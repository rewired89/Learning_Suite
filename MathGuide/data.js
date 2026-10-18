/* MathGuide content. Style rule: best-gossip-in-town. Do not change the teaching voice. */
const COURSE = {
  name: 'Math',
  key: 'mathguide_learned',
  ytSuffix: 'math explained',
  insightLabel: 'The juicy part (key insight)',
  searchHint: 'Search: quadratic, log, Bayes, derivative, mod…',
  heroTitle: 'Math<span>Guide</span>',
  heroText: 'Numbers to calculus, told like the best gossip in town, with fast-calc shortcuts on every card. Ends with math for bioinformatics, cybersecurity and biochemistry, so the other courses in this suite finally make sense.',
  footer: 'Educational only. Toy examples (like the tiny RSA numbers) are for learning, never for real security.'
};

const TAGS = {
  num:    { label: 'Numbers',      color: '#ff5f3d' },
  alg:    { label: 'Algebra',      color: '#ffb454' },
  func:   { label: 'Functions',    color: '#35e2ff' },
  poly:   { label: 'Polynomials',  color: '#c58bff' },
  expo:   { label: 'Exp and Logs', color: '#ff6fb1' },
  prob:   { label: 'Probability',  color: '#2ee6a6' },
  stats:  { label: 'Statistics',   color: '#7cc4ff' },
  trig:   { label: 'Trig',         color: '#ffe066' },
  linalg: { label: 'Matrices',     color: '#ff8a5c' },
  calc:   { label: 'Calculus',     color: '#9d8bff' },
  bio:    { label: 'Bio math',     color: '#5be37a' },
  cyber:  { label: 'Cyber math',   color: '#00e5ff' },
  ref:    { label: 'Cheat sheet',  color: '#b59c92' }
};

const SECTIONS = [
{
  id: 'numbers', icon: '🔢', title: 'Numbers & Operations',
  subtitle: 'The cast of characters, and the rules for who goes first.',
  concepts: [
    {
      id: 'number-types', title: 'Types of Numbers', tags: ['num'],
      chain: ["Naturals: 1, 2, 3", "Integers add negatives and zero", "Rationals are fractions", "Irrationals never end", "Reals = all of them on the line"],
      blurb: 'Numbers come in families, and each new family was invented because the old one could not answer a question.',
      detail: `Okay, so numbers were not invented all at once. Each family showed up to fix a problem.
• <strong>Natural numbers</strong>: 1, 2, 3... for counting sheep.
• <strong>Integers</strong>: ...-2, -1, 0, 1, 2... Needed once somebody asked "what is 3 minus 5?" (debt!).
• <strong>Rational numbers</strong>: anything that can be written as a fraction a/b. 1/2, -7/3, 0.75. Decimals either stop or repeat forever (1/3 = 0.333...).
• <strong>Irrational numbers</strong>: cannot be a fraction. Decimals go on forever with no repeating pattern. <strong>sqrt(2) = 1.41421356...</strong>, <strong>pi = 3.14159...</strong>, <strong>e = 2.71828...</strong>.
• <strong>Real numbers</strong>: all of the above, every point on the number line.
• Beyond: <strong>complex numbers</strong> (a + bi, where i squared is -1). Needed for waves, circuits and quantum.

Plot twist: the Greeks supposedly freaked out when they proved sqrt(2) is irrational. Story says the Pythagoreans did not take it well.

Divisibility rules (free speed):
• By 3: digits add up to a multiple of 3 (417: 4+1+7 = 12, yes).
• By 9: digits add up to a multiple of 9.
• By 4: last two digits divisible by 4.
• By 11: alternate the digits' signs and add (918,082: 9-1+8-0+8-2 = 22, yes).`,
      memory: 'N for Natural (counting), Z for "Zahlen" (integers, German), Q for Quotient (fractions), R for Real. Each one swallows the one before it.',
      shortcut: 'Digit-sum trick: a number is divisible by 3 (or 9) exactly when its digits add to a multiple of 3 (or 9). Check 5,274: 5+2+7+4 = 18, so divisible by 9.',
      examTip: '0.999... repeating is EXACTLY 1, not "almost". (Let x = 0.999..., then 10x = 9.999..., subtract: 9x = 9, so x = 1.)',
      facts: ["sqrt(2) is irrational", "pi about 3.14159", "e about 2.71828", "i^2 = -1", "Rationals: stop or repeat", "0.999... = 1"]
    },
    {
      id: 'order-of-operations', title: 'Order of Operations', tags: ['num'],
      chain: ["Parentheses first", "Then exponents", "Then multiply and divide", "Then add and subtract", "Left to right on ties"],
      blurb: 'Math has a pecking order. Ignore it and 6 + 2 x 3 turns into a fight with two answers.',
      detail: `<strong>PEMDAS</strong> (or BODMAS in the UK):
1. <strong>P</strong>arentheses (brackets)
2. <strong>E</strong>xponents
3. <strong>M</strong>ultiplication and <strong>D</strong>ivision, left to right (same level)
4. <strong>A</strong>ddition and <strong>S</strong>ubtraction, left to right (same level)

Test yourself:
• 6 + 2 x 3: multiply first, so 6 + 6 = <strong>12</strong>, not 24.
• (6 + 2) x 3 = 8 x 3 = 24. Parentheses win.
• 12 / 3 x 2: left to right, so 4 x 2 = <strong>8</strong>, not 2.
• -3^2 = -(3^2) = <strong>-9</strong>. But (-3)^2 = <strong>9</strong>. The bracket changes everything.
• 2 + 3^2 x 2 = 2 + 9 x 2 = 2 + 18 = 20.

Why exponents beat multiplication: they are repeated multiplication, so they are "stronger".

Calculator and code gossip: many programming languages follow the same order, but not all. When in doubt, add parentheses. Clear beats clever.

Fraction bars count as brackets: (3 + 5) / (2 + 2) means the whole top divided by the whole bottom.`,
      memory: 'Please Excuse My Dear Aunt Sally. Multiplication and Division share a rank. So do Addition and Subtraction. Do not treat M before D, or A before S, as a rule.',
      shortcut: 'When unsure, add brackets until nobody could misread it. In code and spreadsheets this saves hours.',
      examTip: 'The classic trap: -x^2 is the NEGATIVE of x squared, not (-x) squared. Always check where the minus sign sits.',
      facts: ["PEMDAS / BODMAS", "6 + 2 x 3 = 12", "12 / 3 x 2 = 8", "-3^2 = -9", "(-3)^2 = 9", "Same rank: left to right"]
    },
    {
      id: 'fractions-percent', title: 'Fractions, Decimals and Percent', tags: ['num'],
      chain: ["Fraction = part / whole", "Decimal = divide it out", "Percent = out of 100", "Convert freely", "Percent change uses the starting value"],
      blurb: 'Three costumes for the same idea. Learn to swap costumes quickly and half of daily math gets easier.',
      detail: `A <strong>fraction</strong> is part / whole. A <strong>decimal</strong> is that division done. A <strong>percent</strong> is that per hundred.

Must-know matches:
• 1/2 = 0.5 = 50%
• 1/4 = 0.25 = 25%
• 1/5 = 0.2 = 20%
• 1/8 = 0.125 = 12.5%
• 1/3 = 0.333... = 33.3%
• 3/4 = 0.75 = 75%

Operations:
• Add fractions: common denominator. 1/2 + 1/3 = 3/6 + 2/6 = <strong>5/6</strong>.
• Multiply: straight across. 2/3 x 3/4 = 6/12 = <strong>1/2</strong>.
• Divide: flip and multiply. (1/2) / (1/4) = 1/2 x 4 = <strong>2</strong>.

<strong>Percent change</strong> = (new - old) / old x 100.
• Price goes from 80 to 100: (20 / 80) x 100 = <strong>25% up</strong>.
• Then it falls back from 100 to 80: (20 / 100) = <strong>20% down</strong>. Not symmetric! Different base each time.

Percentage <em>points</em> are not percent: going from 10% to 12% is +2 percentage points but a 20% relative increase. News headlines love to blur that.

Successive percentages multiply: +10% then -10% = 1.1 x 0.9 = 0.99, so you end 1% lower.`,
      memory: 'Percent literally means "per cent", per hundred. 7% of 200 is 7 per hundred, twice, so 14.',
      shortcut: '10% = move the decimal one place. 5% = half of that. 15% tip = 10% + 5%. On a bill of 64: 6.40 + 3.20 = 9.60.',
      examTip: 'Always say percent of WHAT. A 50% loss needs a 100% gain to recover. (100 down to 50, then 50 up to 100 is +100%.)',
      facts: ["1/8 = 12.5%", "1/3 = 33.3%", "Divide fractions: flip and multiply", "Percent change = (new - old) / old", "+10% then -10% = -1%", "Percentage points differ from percent"]
    },
    {
      id: 'primes-gcd-lcm', title: 'Primes, GCD and LCM', tags: ['num', 'cyber'],
      chain: ["Primes: only 1 and itself", "Every number = primes multiplied", "GCD = biggest shared factor", "LCM = smallest shared multiple", "Euclid finds GCD fast"],
      blurb: 'Primes are the atoms of numbers. Everything is built from them, and a lot of internet security depends on how hard it is to un-build big ones.',
      detail: `A <strong>prime</strong> has exactly two factors: 1 and itself. 2, 3, 5, 7, 11, 13... (2 is the only even prime, and 1 is not prime).

<strong>Fundamental theorem of arithmetic</strong>: every whole number above 1 breaks into primes in exactly one way.
• 84 = 2 x 2 x 3 x 7 = 2^2 x 3 x 7.

<strong>GCD</strong> (greatest common divisor) and <strong>LCM</strong> (least common multiple):
• 48 = 2^4 x 3. 18 = 2 x 3^2.
• GCD: take the smaller power of each shared prime: 2 x 3 = <strong>6</strong>.
• LCM: take the larger power of every prime: 2^4 x 3^2 = <strong>144</strong>.
• Handy link: <strong>GCD x LCM = a x b</strong> (6 x 144 = 864 = 48 x 18).

<strong>Euclid's algorithm</strong> (300 BC and still used in crypto): gcd(a, b) = gcd(b, a mod b).
• gcd(48, 18): 48 mod 18 = 12. gcd(18, 12): 18 mod 12 = 6. gcd(12, 6): 12 mod 6 = 0. Answer: <strong>6</strong>.
• No factoring needed, so it is fast even for 600-digit numbers.

Uses: simplifying fractions (divide top and bottom by the GCD), scheduling (buses every 12 and 18 minutes meet again in LCM = 36 minutes), and RSA encryption (see the Cybersecurity math section).

Primes get sparse: there are about 168 below 1,000 and about 78,000 below a million. There are infinitely many (Euclid proved it).`,
      memory: 'Primes are the atoms, composites are the molecules. GCD = what two molecules share. LCM = the smallest thing both can build up to.',
      shortcut: 'To test if n is prime, try dividing only by primes up to sqrt(n). For 97, sqrt is about 9.8, so try 2, 3, 5, 7. None divide, so 97 is prime.',
      examTip: 'GCD x LCM = a x b. Know one, and the other is one division away.',
      facts: ["2 is the only even prime", "84 = 2^2 x 3 x 7", "gcd(48, 18) = 6", "GCD x LCM = a x b", "Euclid: gcd(a,b) = gcd(b, a mod b)", "168 primes below 1000"]
    }
  ]
},
{
  id: 'algebra', icon: '🧮', title: 'Algebra',
  subtitle: 'Letters pretending to be numbers, and the balance-scale rules to catch them.',
  concepts: [
    {
      id: 'solving-equations', title: 'Solving Linear Equations', tags: ['alg'],
      chain: ["Equation = balanced scale", "Do the same to both sides", "Undo operations in reverse", "Isolate the letter", "Check by plugging back"],
      blurb: 'An equation is a balance scale. Whatever you do to one side, you must do to the other, and the mystery number falls out.',
      detail: `A <strong>variable</strong> is a letter standing in for an unknown number. An <strong>equation</strong> says two things are equal. To solve, you keep the balance and peel layers off x.

Example: 3x + 5 = 20
1. Subtract 5 from both sides: 3x = 15.
2. Divide both sides by 3: <strong>x = 5</strong>.
3. Check: 3(5) + 5 = 20.

Order to undo things: reverse of PEMDAS. Remove additions and subtractions first, then multiplications and divisions.

Variables on both sides: 5x - 4 = 2x + 11.
• Move x terms together: 5x - 2x = 11 + 4 so 3x = 15, <strong>x = 5</strong>.

Fractions: multiply every term by the common denominator to clear them. (x / 2) + (x / 3) = 10: multiply all by 6, 3x + 2x = 60, x = <strong>12</strong>.

Three possible outcomes:
• One solution (normal).
• No solution: 2x + 1 = 2x + 5 reduces to 1 = 5, impossible.
• Infinitely many: 2x + 1 = 2x + 1 reduces to 1 = 1, always true.

Word problems: "A taxi charges 3 plus 2 per km. A ride cost 17. How far?" 3 + 2d = 17, so d = 7 km.`,
      memory: 'Balance scale rule: touch one side, touch the other. Then undo in reverse order, like taking off clothes in the opposite order you put them on.',
      shortcut: 'Plug-in check beats re-solving. Put your answer back into the ORIGINAL equation. If both sides match, you are done in five seconds.',
      examTip: 'Distribute minus signs carefully: -(x - 3) = -x + 3, not -x - 3. This single slip causes most wrong answers.',
      facts: ["Do the same to both sides", "3x + 5 = 20 gives x = 5", "Clear fractions with the LCD", "No solution: contradiction", "Infinite solutions: identity", "Always check your answer"]
    },
    {
      id: 'inequalities', title: 'Inequalities', tags: ['alg'],
      chain: ["Greater or less, not equal", "Solve like an equation", "Flip the sign if you multiply by a negative", "Answers are ranges", "Show on a number line"],
      blurb: 'Same as equations, but the answer is a whole range. One sneaky rule: multiply by a negative and the arrow flips.',
      detail: `Symbols: <strong>&lt;</strong> less than, <strong>&gt;</strong> greater than, <strong>&le;</strong> at most, <strong>&ge;</strong> at least.

Solve like an equation with ONE big exception:
<strong>If you multiply or divide both sides by a negative number, flip the inequality.</strong>

Example: -2x + 3 &lt; 11
• Subtract 3: -2x &lt; 8
• Divide by -2 and FLIP: <strong>x &gt; -4</strong>.
• Check with x = 0: -2(0) + 3 = 3 &lt; 11. True.

Why the flip? 3 &lt; 5 is true. Multiply by -1: -3 and -5. Now -3 is bigger, so it becomes -3 &gt; -5.

Answers come as ranges: x &gt; -4 means "every number to the right of -4". Open circle for &lt; or &gt;, filled circle for &le; or &ge;.

Compound inequalities: -1 &lt; 2x + 3 &le; 9 means subtract 3 across, then divide by 2: <strong>-2 &lt; x &le; 3</strong>.

Absolute value: |x| &lt; 3 means -3 &lt; x &lt; 3 (within 3 of zero). |x| &gt; 3 means x &lt; -3 or x &gt; 3 (farther than 3).

Real life: "at least 60% to pass", "no more than 4 g", "speed under 50". Safe ranges in engineering and medicine are inequalities.`,
      memory: 'The flip rule: multiplying by a negative mirrors the number line, so the "bigger" side swaps with the "smaller".',
      shortcut: 'Test one number from each region on the number line. If it makes the original inequality true, the whole region works.',
      examTip: 'Do NOT flip when you add or subtract a negative. Only when you multiply or divide by one.',
      facts: ["Flip when multiplying by a negative", "-2x + 3 < 11 gives x > -4", "|x| < 3 means -3 < x < 3", "Open circle for strict", "Filled circle for or-equal", "Test a point to check"]
    },
    {
      id: 'quadratics-factoring', title: 'Factoring and the Quadratic Formula', tags: ['alg', 'poly'],
      chain: ["Quadratic: ax^2 + bx + c = 0", "Try to factor", "Or use the formula", "Discriminant picks the count", "Roots are where it crosses zero"],
      blurb: 'The equations that describe throws, arcs and bridges. Two tools: factoring when it is nice, the formula when it is not.',
      detail: `A <strong>quadratic</strong> has an x squared: <strong>ax^2 + bx + c = 0</strong>.

<strong>Factoring</strong>: find two numbers that <strong>multiply to c</strong> and <strong>add to b</strong>.
• x^2 - 5x + 6 = 0. Numbers: -2 and -3 (product 6, sum -5).
• (x - 2)(x - 3) = 0, so <strong>x = 2 or x = 3</strong>.
• Zero-product rule: if A x B = 0, then A = 0 or B = 0.

<strong>The quadratic formula</strong> (always works):
<strong>x = (-b +/- sqrt(b^2 - 4ac)) / (2a)</strong>

Example: 2x^2 + 3x - 2 = 0 (a = 2, b = 3, c = -2).
• Discriminant: 9 - 4(2)(-2) = 25.
• x = (-3 +/- 5) / 4, so <strong>x = 0.5 or x = -2</strong>.

The <strong>discriminant D = b^2 - 4ac</strong> tells the story:
• D &gt; 0: two real solutions.
• D = 0: one repeated solution.
• D &lt; 0: no real solutions (two complex ones).

<strong>Completing the square</strong>: x^2 + 6x = 7 becomes (x + 3)^2 = 16, so x = -3 +/- 4. It is how the formula was born.

Real use: a ball thrown up at 20 m/s: height h = 20t - 4.9t^2. When does it land? Set h = 0: t(20 - 4.9t) = 0, so t = 0 or t = <strong>4.08 s</strong>.`,
      memory: 'Sing it: "x equals negative b, plus or minus the square root of b squared minus 4ac, all over 2a". Every algebra student does.',
      shortcut: 'Sum and product trick: the two roots add to -b/a and multiply to c/a. For x^2 - 5x + 6: sum 5, product 6, roots 2 and 3. Instant check.',
      examTip: 'Move everything to one side so the other side is exactly 0 BEFORE factoring or using the formula.',
      facts: ["x = (-b +/- sqrt(b^2 - 4ac)) / 2a", "D = b^2 - 4ac", "D < 0: no real roots", "Roots sum to -b/a", "Roots multiply to c/a", "Zero-product rule"]
    },
    {
      id: 'ratios-variation', title: 'Ratios, Proportions and Variation', tags: ['alg'],
      chain: ["Ratio compares two amounts", "Proportion: two ratios equal", "Cross-multiply", "Direct: both grow together", "Inverse: one up, one down"],
      blurb: 'If 3 apples cost 2 dollars, what do 12 cost? Proportions are the everyday algebra that quietly runs recipes, maps and medicine doses.',
      detail: `A <strong>ratio</strong> compares two quantities: 3 : 2. A <strong>proportion</strong> says two ratios are equal: 3/2 = 12/x.

Solve by <strong>cross-multiplying</strong>: 3x = 24, so <strong>x = 8</strong>.

<strong>Direct variation</strong>: y = k x. Double x, double y.
• Distance = speed x time at a fixed speed. 60 km/h: 2 h gives 120 km, 4 h gives 240 km.

<strong>Inverse variation</strong>: y = k / x. Double x, halve y.
• Time = distance / speed. Double the speed, half the time.

Unit rates: 450 g for 3 dollars is 150 g per dollar. Compare shops by unit rate, not sticker price.

Scale factors: a map at 1 : 50,000 means 1 cm is 50,000 cm = 500 m. 3.4 cm on the map is 1.7 km.

Scaling surprises (grown-up math):
• Double every side of a shape: area x4, volume x8.
• That is why big animals need thick legs (weight grows as volume, strength as area), and why cells stay small.

Medicine example: dose 5 mg per kg. A 60 kg adult: 300 mg. A 15 kg child: 75 mg.

Rates in chemistry and bioinformatics use the same idea: concentration = amount / volume.`,
      memory: 'Direct = both ride the elevator together. Inverse = a seesaw, one goes up while the other goes down.',
      shortcut: 'Unit rate first. Find "per one", then multiply. 3 for 2 dollars is 0.67 each, so 12 cost 8.',
      examTip: 'Area scales with the SQUARE of length, volume with the CUBE. Doubling a cube\'s side makes it 8 times heavier, not 2.',
      facts: ["Cross-multiply: a/b = c/d gives ad = bc", "Direct: y = kx", "Inverse: y = k/x", "Double side: area x4, volume x8", "Unit rate compares fairly", "Map scale: 1 : 50,000"]
    }
  ]
},
{
  id: 'functions', icon: '📈', title: 'Functions & Graphs',
  subtitle: 'Input goes in, one output comes out. The most important idea in the whole subject.',
  concepts: [
    {
      id: 'what-is-function', title: 'What a Function Is', tags: ['func'],
      chain: ["Rule: input to output", "Each input gets exactly one output", "f(x) notation", "Domain and range", "Compose them like machines"],
      blurb: 'A function is a vending machine. Press one button, get one snack. Never two different snacks for the same button.',
      detail: `A <strong>function</strong> takes an input and returns exactly <strong>one</strong> output. Notation: <strong>f(x) = 2x + 1</strong>. Read it "f of x".

• f(3) = 2(3) + 1 = <strong>7</strong>.
• f(-1) = -1.
• f(a + 1) = 2(a + 1) + 1 = 2a + 3.

<strong>Domain</strong>: allowed inputs. <strong>Range</strong>: possible outputs.
• f(x) = 1/x: domain is all x except 0 (division by zero is forbidden).
• f(x) = sqrt(x): domain x &ge; 0 (no real square roots of negatives).
• f(x) = x^2: range is y &ge; 0.

<strong>Vertical line test</strong>: on a graph, if any vertical line hits it twice, it is not a function (one input, two outputs). A circle fails. A parabola opening up passes.

<strong>Composition</strong>: feed one function into another. If f(x) = 2x and g(x) = x + 3, then f(g(x)) = 2(x + 3) = <strong>2x + 6</strong>. Order matters: g(f(x)) = 2x + 3.

Functions are everywhere:
• Temperature as a function of time.
• Reaction speed as a function of concentration.
• A BCI classifier is a function from features to a label.
• A hash is a function from any file to a fixed-size fingerprint.`,
      memory: 'Function = vending machine. One button, one snack. Domain = the buttons that exist. Range = the snacks that can come out.',
      shortcut: 'To find the domain, hunt for the two troublemakers: dividing by zero and square roots of negatives. Everything else is allowed.',
      examTip: 'f(x) is NOT "f times x". It means "the output of f when the input is x".',
      facts: ["f(3) = 7 for f(x) = 2x + 1", "Domain of 1/x: not 0", "Domain of sqrt(x): x >= 0", "Vertical line test", "f(g(x)) is not g(f(x))", "Hash = function to a fingerprint"]
    },
    {
      id: 'linear-functions', title: 'Lines: Slope and Intercept', tags: ['func'],
      chain: ["Straight line = constant change", "Slope = rise / run", "y = mx + b", "b is where it crosses y", "Parallel: same slope"],
      blurb: 'The simplest function with the biggest payoff. Slope is just "how steep", and it shows up everywhere from speed to calibration curves.',
      detail: `A line has a constant rate of change. <strong>y = m x + b</strong>
• <strong>m</strong> = slope = rise / run = (y2 - y1) / (x2 - x1).
• <strong>b</strong> = y-intercept (where it crosses the y-axis, x = 0).

Example: points (1, 3) and (3, 7).
• Slope = (7 - 3) / (3 - 1) = <strong>2</strong>.
• y = 2x + b. Plug (1, 3): 3 = 2 + b, so b = 1. <strong>y = 2x + 1</strong>.

Reading slope:
• Positive: goes uphill. Negative: downhill. Zero: flat. Vertical: undefined.
• Units: if x is hours and y is km, slope is km per hour, i.e. speed.

Relations:
• <strong>Parallel</strong> lines: equal slopes.
• <strong>Perpendicular</strong> lines: slopes multiply to -1 (2 and -1/2).

Point-slope form: y - y1 = m(x - x1). Standard form: Ax + By = C.

Where lines show up:
• Taxi fare: 3 + 2d (3 is b, 2 per km is m).
• <strong>Calibration</strong>: a sensor reads 0.5 V at 0 units and 2.5 V at 100 units. m = 0.02 V per unit. Any lab instrument is a line.
• Ohm's law V = I R is a line through the origin with slope R.
• Linear regression fits the best line to messy data (see Statistics).`,
      memory: 'Slope = "m for mountain". How steep is the mountain? b = where you start on the y-axis, the base camp.',
      shortcut: 'Slope from a graph: pick two clean grid points, count rise over run. From two points, subtract y over subtract x, same order on both.',
      examTip: 'Keep the order consistent: (y2 - y1) over (x2 - x1). Swapping one but not the other flips the sign.',
      facts: ["y = mx + b", "Slope = rise / run", "Parallel: equal slopes", "Perpendicular: m1 x m2 = -1", "Slope has units", "Calibration curves are lines"]
    },
    {
      id: 'transformations-inverse', title: 'Transformations and Inverses', tags: ['func'],
      chain: ["Start with a basic graph", "Shift it", "Stretch or flip it", "Undo it with an inverse", "Inverse mirrors across y = x"],
      blurb: 'Learn one graph, then move it around. Shifts, stretches and flips let you draw a hundred functions from five.',
      detail: `Start with a parent function like f(x) = x^2. Changes:

Changes OUTSIDE the function move things up/down (the obvious direction):
• f(x) + 3: shift up 3.
• -f(x): flip upside down (over the x-axis).
• 2 f(x): stretch vertically by 2.

Changes INSIDE move things sideways (backwards from what you expect):
• f(x - 2): shift <strong>right</strong> 2.
• f(x + 2): shift left 2.
• f(-x): flip over the y-axis.
• f(2x): squeeze horizontally by 2.

Example: y = (x - 2)^2 + 3 is the parabola x^2 moved <strong>right 2, up 3</strong>. Its tip (vertex) is at (2, 3).

<strong>Inverse function</strong> f^-1 undoes f: f^-1(f(x)) = x.
• f(x) = 2x + 1. Swap x and y: x = 2y + 1, solve: <strong>y = (x - 1) / 2</strong>.
• The graph of an inverse is the original reflected across the line y = x.
• Only one-to-one functions (that pass the horizontal line test) have inverses.

Famous inverse pairs: squaring and square root, e^x and ln x, sin and arcsin.

Everyday: converting Celsius to Fahrenheit is f(C) = 1.8C + 32. Its inverse is C = (F - 32) / 1.8.`,
      memory: 'Inside = sideways and backwards ("x - 2" goes RIGHT). Outside = vertical and as expected. Inverse = rewind button.',
      shortcut: 'To find an inverse quickly: swap x and y, then solve for y. Check by plugging a number through both.',
      examTip: 'The "inside is backwards" rule trips everyone. y = (x - 2)^2 moves RIGHT, because x must be bigger to get the same inside value.',
      facts: ["f(x - 2) shifts right 2", "f(x) + 3 shifts up 3", "-f(x) flips over x-axis", "Inverse: swap x and y", "Inverse reflects across y = x", "One-to-one needed"]
    }
  ]
},
{
  id: 'systems-poly', icon: '🧩', title: 'Systems & Polynomials',
  subtitle: 'Several equations at once, and big expressions made of x to various powers.',
  concepts: [
    {
      id: 'systems-equations', title: 'Systems of Equations', tags: ['alg'],
      chain: ["Two unknowns need two equations", "Substitution: solve one, plug in", "Elimination: add equations", "Graph: where lines cross", "One, none or infinite solutions"],
      blurb: 'Two mysteries, two clues. Each clue alone is useless, but together they pin the answer down.',
      detail: `When two letters are unknown, you need two equations.

Example: x + y = 10 and x - y = 2.

<strong>Elimination</strong>: add the equations. The y terms cancel: 2x = 12, <strong>x = 6</strong>. Then y = 10 - 6 = <strong>4</strong>.

<strong>Substitution</strong>: solve one for a letter, then plug it into the other.
• From x - y = 2: x = y + 2.
• Into x + y = 10: (y + 2) + y = 10 so y = 4, x = 6.

<strong>Graphically</strong>: each equation is a line. The solution is where they cross, the point (6, 4).

Possible outcomes:
• Lines cross once: one solution.
• Parallel lines: <strong>no solution</strong>.
• Same line: <strong>infinitely many</strong>.

Word problem: "Adults cost 12, kids cost 7. 10 tickets cost 90 total. How many adults?" a + k = 10 and 12a + 7k = 90. From the first, k = 10 - a. Then 12a + 70 - 7a = 90, 5a = 20, <strong>a = 4 adults</strong>, 6 kids.

Beyond 2 equations: 3 unknowns need 3 equations, and so on. Big systems are solved with matrices (Matrices & Vectors section), which is what computers do for everything from circuits to weather.

Real example: Kirchhoff's laws in a circuit give a system of equations for the unknown currents.`,
      memory: 'Two clues, two unknowns. Add them to make one letter vanish (elimination), or swap one into the other (substitution).',
      shortcut: 'If the same letter has opposite coefficients (+y and -y), add. If the same coefficients, subtract. Looking for a free cancel saves steps.',
      examTip: 'Always find BOTH unknowns, then plug both into BOTH original equations to check.',
      facts: ["Elimination: add or subtract", "Substitution: solve and plug", "Cross once: one solution", "Parallel: none", "Same line: infinite", "n unknowns need n equations"]
    },
    {
      id: 'polynomial-arithmetic', title: 'Polynomial Arithmetic', tags: ['poly'],
      chain: ["Terms like 3x^2", "Degree = biggest power", "Add like terms", "Multiply every term by every term", "Special patterns save time"],
      blurb: 'Polynomials are the Lego bricks of algebra: sums of x to different powers. The skill is multiplying them out without dropping a term.',
      detail: `A <strong>polynomial</strong> is a sum of terms like a x^n with n a whole number: 3x^2 - 5x + 7. The <strong>degree</strong> is the highest power (here 2).

<strong>Adding</strong>: combine like terms. (3x^2 + 2x) + (x^2 - 5x) = <strong>4x^2 - 3x</strong>.

<strong>Multiplying</strong>: every term hits every term (FOIL for two binomials).
(x + 3)(x - 2) = x^2 - 2x + 3x - 6 = <strong>x^2 + x - 6</strong>.

<strong>Special products</strong> (memorize, they show up constantly):
• (a + b)^2 = a^2 + 2ab + b^2. So 103^2 = 100^2 + 2(100)(3) + 9 = 10,609.
• (a - b)^2 = a^2 - 2ab + b^2.
• (a + b)(a - b) = <strong>a^2 - b^2</strong> (difference of squares). 49 x 51 = 50^2 - 1 = 2,499.

Never: (a + b)^2 = a^2 + b^2. The missing middle term 2ab is the most common algebra crime.

<strong>Remainder theorem</strong>: the remainder when f(x) is divided by (x - c) equals f(c). If f(c) = 0, then (x - c) is a factor.

Long division of polynomials works like number long division, and helps find roots.

Why care: orbits, signal approximations, and curve-fitting all use polynomials. A polynomial of degree n is fixed by n + 1 points.`,
      memory: 'FOIL: First, Outer, Inner, Last. But the real rule is bigger: every term multiplies every term.',
      shortcut: 'Squares near a round number: 47^2 = (50 - 3)^2 = 2500 - 300 + 9 = 2,209. Difference of squares: 38 x 42 = 40^2 - 2^2 = 1,596.',
      examTip: '(a + b)^2 is NOT a^2 + b^2. Do not forget the 2ab. Test it with a = b = 1: left is 4, wrong version gives 2.',
      facts: ["(a+b)^2 = a^2 + 2ab + b^2", "(a+b)(a-b) = a^2 - b^2", "Degree = highest power", "Like terms combine", "Remainder theorem", "n + 1 points fix a degree-n polynomial"]
    },
    {
      id: 'roots-and-factors', title: 'Roots, Factors and End Behavior', tags: ['poly', 'func'],
      chain: ["Root = where f(x) = 0", "Root c means factor (x - c)", "Degree n has n roots", "Some may be complex", "End behavior follows the leading term"],
      blurb: 'The roots of a polynomial are where its graph touches zero. Find them and you can rebuild the whole thing.',
      detail: `A <strong>root</strong> (or zero) of f is a value where f(x) = 0. On the graph, it is where the curve meets the x-axis.

<strong>Root-factor link</strong>: if c is a root, then (x - c) is a factor.
• f(x) = (x - 1)(x + 2)(x - 4) has roots 1, -2, 4.

<strong>Fundamental theorem of algebra</strong>: a degree-n polynomial has exactly <strong>n roots</strong> if you count complex ones and repeats. A cubic has 3. A quadratic has 2 (like x^2 + 1 = 0, roots i and -i, both complex).

<strong>Rational root theorem</strong>: possible rational roots are (factors of the constant) / (factors of the leading coefficient). For x^3 - 6x^2 + 11x - 6: try +/-1, 2, 3, 6. Test x = 1: 1 - 6 + 11 - 6 = 0. So (x - 1) is a factor, and the rest factors as (x - 2)(x - 3). Roots: <strong>1, 2, 3</strong>.

<strong>Multiplicity</strong>: a repeated root, like (x - 2)^2, makes the graph touch and bounce off the axis instead of crossing.

<strong>End behavior</strong> depends on the degree and the leading coefficient:
• Even degree, positive leading: both ends go up (like x^2).
• Odd degree, positive leading: left down, right up (like x^3).
• Negative leading coefficient: flip it.

Turning points: at most (degree - 1).

Real-life: engineers find the roots of the characteristic polynomial to tell if a system is stable. Same idea as finding resonances in a circuit.`,
      memory: 'Root = a place the curve hits the floor. If x = c is the floor-hit, (x - c) is the ticket that got it there.',
      shortcut: 'Test easy numbers first: x = 1, -1, 2, -2. If f(c) = 0, you found a factor. Then divide it out and you have a smaller problem.',
      examTip: 'A cubic must cross the x-axis at least once (odd degree ends point in opposite directions). An even degree curve might never touch it.',
      facts: ["Root: f(c) = 0", "Root c gives factor (x - c)", "Degree n: n roots counting complex", "Rational root theorem", "Repeated root: touches and bounces", "Odd degree: ends opposite"]
    }
  ]
},
{
  id: 'expo-logs', icon: '📊', title: 'Exponents & Logs',
  subtitle: 'Repeated multiplication, and the undo button for it. This is where growth, decay, pH and decibels live.',
  concepts: [
    {
      id: 'exponent-rules', title: 'Exponent Rules', tags: ['expo'],
      chain: ["a^n = multiply a, n times", "Same base multiply: add powers", "Power of a power: multiply", "Zero power = 1", "Negative power = flip"],
      blurb: 'Exponents are shorthand for repeated multiplication, and five tiny rules let you handle 2^100 without a calculator.',
      detail: `<strong>a^n</strong> means a multiplied by itself n times. 2^5 = 2 x 2 x 2 x 2 x 2 = 32.

The rules (same base a):
• <strong>a^m x a^n = a^(m+n)</strong>. 2^3 x 2^4 = 2^7 = 128.
• <strong>a^m / a^n = a^(m-n)</strong>. 2^7 / 2^3 = 2^4 = 16.
• <strong>(a^m)^n = a^(mn)</strong>. (2^3)^2 = 2^6 = 64.
• <strong>a^0 = 1</strong> (any non-zero a). Because a^3 / a^3 = a^0 = 1.
• <strong>a^(-n) = 1 / a^n</strong>. 2^-3 = 1/8.
• <strong>a^(1/n) = nth root</strong>. 9^(1/2) = 3. 8^(1/3) = 2. And a^(m/n) = (nth root of a)^m.

Mixed bases: (ab)^n = a^n b^n. But (a + b)^n is NOT a^n + b^n.

Powers of 2 every computer person knows:
• 2^10 = 1,024 (about a thousand). 2^20 = about a million. 2^30 = about a billion.
• 2^8 = 256 (one byte). 2^16 = 65,536. 2^32 = about 4.29 billion.

Scientific notation uses powers of 10: 3 x 10^8. Multiply by adding exponents.

Powers of 4 for DNA: a 10-letter DNA word has 4^10 = <strong>1,048,576</strong> possibilities. A 20-letter one has about 10^12.

Exponents grow brutally. A chess legend: 1 grain on square 1, doubling each square. Square 64 has 2^63 = 9.2 x 10^18 grains. More than the world's rice for centuries.`,
      memory: 'Multiply same base: ADD powers. Power of a power: MULTIPLY powers. Anything to the zero: 1. Negative: flip it.',
      shortcut: '2^10 is about 1,000, so 2^n is about 1,000^(n/10). 2^40 is about 1 trillion. This is how you estimate bits, bytes and DNA combos in your head.',
      examTip: 'Same base needed to combine powers. 2^3 x 3^2 does NOT become 6^5.',
      facts: ["a^m x a^n = a^(m+n)", "(a^m)^n = a^(mn)", "a^0 = 1", "a^-n = 1/a^n", "2^10 = 1,024", "4^10 = 1,048,576"]
    },
    {
      id: 'growth-decay', title: 'Exponential Growth and Decay', tags: ['expo'],
      chain: ["Multiply by the same factor each step", "A = A0 x b^t", "Continuous: A0 e^(rt)", "Doubling time and half-life", "Rule of 70"],
      blurb: 'Bacteria, bank accounts and radioactive atoms all follow the same curve. Change grows with size, so it snowballs or fades.',
      detail: `When change each step is a fixed <strong>percentage</strong> (not a fixed amount), you get exponential behavior.

<strong>A = A0 x b^t</strong> (b = growth factor per step).
• Bacteria doubling every 20 min: N = N0 x 2^(t / 20). After 10 hours (30 doublings): 2^30 = about a billion times larger.
• Bank: 1,000 at 5% per year: 1000 x 1.05^10 = <strong>1,629</strong> after 10 years.

<strong>Continuous version</strong>: <strong>A = A0 e^(rt)</strong>, where e = 2.71828. Growth if r &gt; 0, decay if r &lt; 0.

<strong>Doubling time</strong> = ln(2) / r = 0.693 / r.
<strong>Half-life</strong> = ln(2) / |r|. Carbon-14 half-life = 5,730 years.

<strong>Rule of 70</strong>: at r percent growth, doubling time is about <strong>70 / r</strong> periods. 7% growth doubles in 10 periods. A 3.5% economy doubles in 20 years.

Decay: after n half-lives, the amount left is (1/2)^n. After 5 half-lives, 3%. After 10, 0.1%.

Contrast with linear: linear adds the same amount each step, exponential multiplies by the same factor. Linear loses the race eventually, every time.

Where you will meet it:
• Cell cultures and viral spread (early on).
• Radioactive dating and drug clearance (half-life).
• Protein dilution in growing cells (halves each doubling).
• Compound interest and debts.
• In neurons: the RC decay of voltage, e^(-t / tau).`,
      memory: 'Exponential = a rumor with a multiplier. Each person tells two more, so the crowd doubles, then doubles again.',
      shortcut: 'Rule of 70: doubling time is about 70 / (percent growth). Rule of 72 is a friendlier alternative that divides evenly by more numbers. Both are mental-math gold.',
      examTip: 'Do not mix up "5% more" (multiply by 1.05) with "5 more" (add 5). Percent per step means exponential.',
      facts: ["A = A0 b^t", "A = A0 e^(rt)", "Doubling time = ln 2 / r", "Rule of 70", "5 half-lives leaves about 3%", "1.05^10 = 1.629"]
    },
    {
      id: 'logarithms', title: 'Logarithms', tags: ['expo'],
      chain: ["Log asks: what power?", "log_b(x) = y means b^y = x", "Turns multiplying into adding", "Natural log uses e", "Change of base"],
      blurb: 'A logarithm answers one question: "what exponent do I need?" It is the undo button for exponents.',
      detail: `<strong>log_b(x) = y</strong> means <strong>b^y = x</strong>. It asks: "To what power must I raise b to get x?"

• log_10(1000) = <strong>3</strong>, because 10^3 = 1000.
• log_2(32) = <strong>5</strong>, because 2^5 = 32.
• log_b(1) = 0 (any b). log_b(b) = 1.
• <strong>ln</strong> = log base e (natural log). ln(e) = 1.

Superpower rules (turn hard operations into easy ones):
• <strong>log(xy) = log x + log y</strong> (multiply becomes add).
• <strong>log(x / y) = log x - log y</strong>.
• <strong>log(x^n) = n log x</strong> (the power drops down).

Slide rules used these rules for centuries to multiply by sliding rulers.

Example: how many digits does 2^100 have? log10(2^100) = 100 x 0.301 = 30.1, so 31 digits.

<strong>Change of base</strong>: log_b(x) = ln(x) / ln(b). log_2(10) = ln 10 / ln 2 = 3.32. That tells you 10 decimal digits take about 3.32 bits each.

<strong>Solving exponentials</strong>: 2^x = 50. Take logs: x = log 50 / log 2 = 1.699 / 0.301 = <strong>5.64</strong>. (Same as "how many doublings from 1 to 50 cells": 5.64. Hello, regrowth after damage.)

Useful values: log10(2) = 0.301, log10(3) = 0.477, ln(2) = 0.693, ln(10) = 2.303.

Warning: log of zero or a negative number is undefined (for real numbers).`,
      memory: 'Log = "how many times do I multiply?" log_2(8) = 3 because you multiply 2 three times. It counts zeros for base 10.',
      shortcut: 'Digits in a number = floor(log10 x) + 1. Bits needed = log2(x) = 3.32 x (number of decimal digits). A 12-digit number needs about 40 bits.',
      examTip: 'log(x + y) does NOT equal log x + log y. The sum rule works for PRODUCTS inside the log, not sums.',
      facts: ["log_b(x) = y means b^y = x", "log(xy) = log x + log y", "log(x^n) = n log x", "log10(2) = 0.301", "ln(e) = 1", "log2(10) = 3.32"]
    },
    {
      id: 'log-scales', title: 'Log Scales in the Real World', tags: ['expo'],
      chain: ["Huge ranges are hard to plot", "Take the log", "Each step = multiply by a factor", "pH, decibels, Richter", "Straight lines mean exponential"],
      blurb: 'When numbers span a trillion-fold range, the world switches to logs. That is why pH, decibels and earthquakes all use odd-looking scales.',
      detail: `A <strong>log scale</strong> puts equal distance between equal <strong>ratios</strong>, not equal differences. 1, 10, 100, 1000 are evenly spaced.

Famous ones:
• <strong>pH = -log10[H+]</strong>. pH 3 versus pH 6: 1,000 times more H+.
• <strong>Decibels</strong>: dB = 10 log10(I / I0). +10 dB = 10x intensity. +3 dB is about 2x.
• <strong>Richter / moment magnitude</strong>: each whole step = about 31.6 times more energy (10^1.5). A magnitude 7 releases about 1,000 times the energy of a 5.
• <strong>Phred quality scores</strong> in DNA sequencing: Q = -10 log10(P_error). Q30 = 1 error in 1,000.
• <strong>Information</strong>: bits = log2(possibilities).
• <strong>Stellar magnitude</strong>, and audio gain.

<strong>Semi-log plots</strong>: log y-axis, normal x-axis. Exponential growth plots as a straight line, whose slope is the growth rate. A bacterial growth curve on a log axis shows a clean line during growth.

<strong>Log-log plots</strong>: both axes log. Power laws (y = a x^k) become straight lines, with slope k. EEG power spectra (about 1 / f) look straight on log-log.

Why the brain does it too: your ears and eyes respond roughly logarithmically, so a 10x louder sound feels about 2x louder. Weber-Fechner law.

Reading tip: on a log axis, equal vertical distances mean equal MULTIPLES, so 100 to 1,000 is the same height as 1 to 10.`,
      memory: 'Log scale = counting zeros instead of counting units. Every step up is "times ten", not "plus ten".',
      shortcut: 'For dB: every +10 is 10x, every +3 is 2x, every +20 is 100x. So 46 dB = 40 + 3 + 3 = 10,000 x 2 x 2 = 40,000x.',
      examTip: 'A change of 1 on a log scale is a MULTIPLICATION, not an addition. pH 5 is ten times more acidic than pH 6, not "one more".',
      facts: ["pH = -log10[H+]", "+10 dB = 10x intensity", "+1 magnitude = about 31.6x energy", "Q30 = 1 error in 1000", "Semi-log: exponential becomes a line", "Log-log: power law becomes a line"]
    }
  ]
},
{
  id: 'prob', icon: '🎲', title: 'Probability & Combinatorics',
  subtitle: 'Counting the ways things can go, and how likely each one is.',
  concepts: [
    {
      id: 'counting-permutations', title: 'Counting: Factorials, Permutations, Combinations', tags: ['prob'],
      chain: ["Multiply the choices", "n! = n x (n-1) x ... x 1", "Order matters: permutation", "Order ignored: combination", "C(n,k) = n! / (k!(n-k)!)"],
      blurb: 'How many ways can things be arranged or picked? Answers get huge fast, and that explosion is the reason passwords and DNA are interesting.',
      detail: `<strong>Counting principle</strong>: independent choices multiply. 3 shirts x 4 pants = <strong>12</strong> outfits.

<strong>Factorial</strong>: n! = n x (n-1) x ... x 1. 5! = 120. 10! = 3,628,800. 0! = 1 by convention.
• 5 people in a line: 5! = 120 orders.

<strong>Permutations</strong> (order matters): pick k from n in order.
<strong>P(n, k) = n! / (n - k)!</strong>. Gold, silver, bronze among 8 runners: 8 x 7 x 6 = <strong>336</strong>.

<strong>Combinations</strong> (order ignored): <strong>C(n, k) = n! / (k! (n - k)!)</strong>.
• Choose 3 runners from 8 for a relay team: 336 / 6 = <strong>56</strong>.
• Poker hands, 5 from 52: C(52, 5) = <strong>2,598,960</strong>.
• Lottery 6 from 49: C(49, 6) = <strong>13,983,816</strong>.

Why divide by k!? Because each group of k was counted k! times in different orders.

Combinations with symmetry: C(n, k) = C(n, n - k). Choosing who goes also chooses who stays.

<strong>Pascal's triangle</strong>: each entry is the sum of the two above. Row n gives the C(n, k) values: 1, 4, 6, 4, 1. They are also the coefficients of (a + b)^4.

Subsets: a set of n things has 2^n subsets. 10 genes ON/OFF: 1,024 patterns.

Biology tie-in: how many ways to arrange the 4 DNA bases in a 5-letter word? 4^5 = 1,024 (repetition allowed, so power, not factorial).`,
      memory: 'Permutation = Position matters (a podium). Combination = Committee (just who is in). Committees are smaller because order is ignored.',
      shortcut: 'Cancel before multiplying: C(10, 3) = (10 x 9 x 8) / (3 x 2 x 1) = 720 / 6 = 120. Never compute full factorials.',
      examTip: 'Ask: "does swapping two picks give a different outcome?" Yes, permutation. No, combination.',
      facts: ["5! = 120", "P(n,k) = n!/(n-k)!", "C(n,k) = n!/(k!(n-k)!)", "C(52,5) = 2,598,960", "C(49,6) = 13,983,816", "n things have 2^n subsets"]
    },
    {
      id: 'probability-basics', title: 'Probability Basics', tags: ['prob'],
      chain: ["P = favorable / total", "Between 0 and 1", "Complement: 1 - P", "OR: add (minus overlap)", "AND (independent): multiply"],
      blurb: 'Probability is just counting with a denominator. Learn five rules and most puzzles fall apart.',
      detail: `<strong>P(event) = favorable outcomes / total outcomes</strong> (when all equally likely).

• Fair coin heads: 1/2. Die shows a 5: 1/6.
• Two dice sum to 7: 6 combos out of 36 = <strong>1/6</strong>.

Range: 0 (impossible) to 1 (certain).

The rules:
• <strong>Complement</strong>: P(not A) = 1 - P(A). "At least one" problems love it.
• <strong>OR</strong> (mutually exclusive): add. P(1 or 2 on a die) = 2/6.
• <strong>OR</strong> (general): P(A or B) = P(A) + P(B) - P(A and B).
• <strong>AND</strong> (independent): multiply. Two heads in a row: 1/2 x 1/2 = <strong>1/4</strong>.

<strong>"At least one" shortcut</strong>: P(at least one 6 in 4 rolls) = 1 - (5/6)^4 = 1 - 0.482 = <strong>51.8%</strong>. (Famous: a gambler's puzzle that inspired early probability theory.)

<strong>Birthday paradox</strong>: in a group of 23 people there is a better than 50% chance two share a birthday. P(no match) = 365/365 x 364/365 x ... = 0.493 for 23. Counterintuitive because we count PAIRS (253 pairs), not people.

<strong>Gambler's fallacy</strong>: after 5 heads in a row, the next flip is still 50/50. Coins have no memory.

Law of large numbers: with many trials, the observed frequency approaches the true probability. 10 flips can give 7 heads. 10,000 flips will be near 5,000.

Same idea in EEG: single trials are noisy but averages converge.`,
      memory: '"At least one" = 1 minus "none". AND = multiply. OR = add (and subtract the overlap so you do not double-count).',
      shortcut: 'For "at least one" questions, always compute the opposite ("none") and subtract from 1. Much simpler than adding every case.',
      examTip: 'Multiply only when events are INDEPENDENT. Drawing cards without replacement changes the odds for the next draw.',
      facts: ["P = favorable / total", "P(not A) = 1 - P(A)", "Independent AND: multiply", "Two dice sum 7: 1/6", "23 people: >50% birthday match", "Coins have no memory"]
    },
    {
      id: 'conditional-bayes', title: 'Conditional Probability and Bayes', tags: ['prob'],
      chain: ["P(A|B) = given B happened", "Reduces the possible world", "Bayes flips the question", "Prior x likelihood", "Base rates matter a lot"],
      blurb: 'The idea that explains why a 99% accurate test can still be wrong most of the time. Best gossip in all of statistics.',
      detail: `<strong>Conditional probability</strong>: P(A | B) = chance of A <em>given</em> B already happened. <strong>P(A|B) = P(A and B) / P(B)</strong>.

Example: a card is red (B). Chance it is a heart (A)? 13 hearts out of 26 red cards = 1/2.

<strong>Bayes' theorem</strong>: <strong>P(A|B) = P(B|A) x P(A) / P(B)</strong>.

The famous test paradox:
• A disease affects 1% of people (prevalence).
• Test: 99% sensitivity (catches 99% of sick people), 5% false positive rate.
• You test positive. How likely are you sick?

Count out 10,000 people:
• 100 are sick, so 99 test positive.
• 9,900 are healthy, and 5% of them (495) test positive falsely.
• Total positives: 99 + 495 = 594. Sick among them: 99 / 594 = <strong>16.7%</strong>.

A "99% accurate" test, and a positive result is only about 1 in 6 likely to be real. Reason: the disease is rare, so false alarms from the huge healthy group outnumber true hits. This is the <strong>base rate effect</strong>.

Where Bayes matters:
• Medical screening, spam filters, forensic evidence.
• <strong>BCI classifiers</strong>: if a "yes" command is rare, even a good detector causes lots of false triggers.
• <strong>Intrusion detection</strong> in cybersecurity: rare attacks, tons of benign traffic, so a 1% false alarm rate buries analysts.
• Updating beliefs: prior, then evidence, then posterior.

Bayesian thinking: start with a prior belief, update with data. Strong evidence moves you a lot, weak evidence a little.`,
      memory: 'Always ask "out of how many?" Draw a 10,000-person crowd and count. The base rate is the loudest voice in the room.',
      shortcut: 'Natural frequencies beat formulas: picture 1,000 or 10,000 people, split into groups, and count true and false positives.',
      examTip: 'P(A|B) and P(B|A) are NOT the same. "Most terrorists are men" is far from "most men are terrorists". Confusing them is the prosecutor\'s fallacy.',
      facts: ["P(A|B) = P(A and B) / P(B)", "Bayes: P(A|B) = P(B|A) P(A) / P(B)", "1% prevalence, 99% sensitive, 5% false pos: 16.7%", "Base rate matters", "Posterior = updated belief", "Prosecutor's fallacy"]
    },
    {
      id: 'expected-binomial', title: 'Expected Value and the Binomial', tags: ['prob'],
      chain: ["Average over outcomes", "E = sum of value x probability", "Repeated yes/no trials", "P(k) = C(n,k) p^k (1-p)^(n-k)", "Mean np, SD sqrt(npq)"],
      blurb: 'What you would get on average if you played forever, and the formula for "how many successes in n tries".',
      detail: `<strong>Expected value</strong>: <strong>E = sum of (value x probability)</strong>.
• A die: (1+2+3+4+5+6) / 6 = <strong>3.5</strong>. You never roll a 3.5, but that is the long-run average.
• Lottery: ticket costs 2, jackpot 10 million at 1 in 14 million: E = 10,000,000 / 14,000,000 = 0.71, so you lose about 1.29 per ticket on average (ignoring small prizes).
• Casinos exist because E is negative for you.

<strong>Binomial distribution</strong>: n independent yes/no trials, each success with probability p.
<strong>P(exactly k) = C(n, k) p^k (1-p)^(n-k)</strong>

Example: 10 fair coin flips, exactly 5 heads: C(10, 5) x (1/2)^10 = 252 / 1024 = <strong>24.6%</strong>.
• Exactly 8 or more heads: (45 + 10 + 1) / 1024 = 56/1024 = <strong>5.5%</strong>. Unusual but not shocking.

<strong>Mean = n p</strong>. <strong>SD = sqrt(n p (1 - p))</strong>.
• 100 flips: mean 50, SD = sqrt(25) = 5. So 40 to 60 heads covers about 95% of outcomes.

Where it shows up:
• <strong>BCI accuracy</strong>: 40 test trials, true accuracy 50% (pure chance). Mean 20 correct, SD about 3.2. Getting 26 right (65%) is about 1.9 SD above chance, so p about 0.04. That is why you need enough trials before bragging.
• Quality control: how many defective items in a batch.
• <strong>Dilution/partitioning</strong>: when a cell divides, each of N molecules goes to a daughter with p = 1/2. The count in one daughter is binomial: mean N/2, SD sqrt(N)/2.

Expected value of a sum is the sum of the expected values, always (even if dependent).`,
      memory: 'Expected value = the center of gravity of the outcomes. Binomial = counting heads in a pile of coin flips.',
      shortcut: 'For binomials, mean = np and SD = sqrt(npq). With the 95% rule (mean +/- 2 SD) you can judge "is this result unusual?" without any tables.',
      examTip: 'Expected value is a long-run average, not a prediction for a single trial. You will never roll a 3.5.',
      facts: ["E = sum of value x probability", "Fair die: 3.5", "C(10,5)/2^10 = 24.6%", "Mean = np", "SD = sqrt(np(1-p))", "40 trials at chance: SD about 3.2"]
    }
  ]
},
{
  id: 'stats', icon: '📉', title: 'Statistics',
  subtitle: 'Making sense of messy data, and not fooling yourself.',
  concepts: [
    {
      id: 'center-spread', title: 'Mean, Median, Mode and Spread', tags: ['stats'],
      chain: ["Mean: the balance point", "Median: the middle one", "Mode: most common", "Variance: average squared miss", "Standard deviation: typical miss"],
      blurb: 'One number can summarize a pile of data, but you need two: where the middle is and how spread out it is.',
      detail: `<strong>Center</strong>
• <strong>Mean</strong> = sum / count. Sensitive to outliers.
• <strong>Median</strong> = middle value when sorted. Ignores extremes.
• <strong>Mode</strong> = most frequent value.

Gossip: salaries. Nine people earn 40k and one earns 1 million. Mean = 136k (sounds great), median = <strong>40k</strong> (the truth about the typical person). That is why reports use the median for incomes and house prices.

<strong>Spread</strong>
• <strong>Range</strong> = max - min.
• <strong>Variance</strong> = average of squared distances from the mean.
• <strong>Standard deviation (SD)</strong> = square root of variance, in the same units as the data.

Worked example: data 2, 4, 4, 4, 5, 5, 7, 9.
• Mean = 40 / 8 = <strong>5</strong>.
• Squared deviations: 9, 1, 1, 1, 0, 0, 4, 16 = 32.
• Variance = 32 / 8 = 4. SD = <strong>2</strong>.

Sample vs population: if the data is a <em>sample</em>, divide by <strong>n - 1</strong> instead of n (Bessel's correction). It corrects for the fact that a sample's mean is closer to its own data than the true mean is.

<strong>Quartiles and IQR</strong>: the middle 50% of data lies between Q1 and Q3. A common outlier rule: anything beyond 1.5 x IQR past the quartiles. A boxplot shows these.

In EEG work, the median and IQR resist artifacts better than the mean and SD. One 500 microvolt blink ruins the mean of a quiet recording, but barely moves the median.`,
      memory: 'Mean = where the seesaw balances. Median = the middle kid in a line. SD = how far kids typically stand from the balance point.',
      shortcut: 'Quick SD guess: for roughly bell-shaped data, SD is about range / 4 (for 30 or so points) or range / 6 for larger sets.',
      examTip: 'With skewed data or outliers, report the median. With symmetrical, clean data, mean and median agree.',
      facts: ["Mean = sum / n", "Median resists outliers", "Variance = mean squared deviation", "SD = sqrt(variance)", "Sample: divide by n - 1", "Outlier: 1.5 x IQR"]
    },
    {
      id: 'normal-distribution', title: 'The Normal Distribution', tags: ['stats'],
      chain: ["Bell-shaped curve", "Mean in the middle", "SD sets the width", "68 - 95 - 99.7 rule", "z-score = steps from the mean"],
      blurb: 'The famous bell curve. Heights, measurement errors and noise all tend to follow it, thanks to one of the best tricks in math.',
      detail: `Many things pile up in a symmetrical <strong>bell curve</strong> around their mean: heights, test scores, measurement errors, thermal noise.

The <strong>68-95-99.7 rule</strong> (within 1, 2, 3 SD of the mean):
• <strong>68%</strong> within 1 SD.
• <strong>95%</strong> within 2 SD (more exactly 1.96).
• <strong>99.7%</strong> within 3 SD.

<strong>z-score</strong>: z = (x - mean) / SD. "How many SDs from average?"
• IQ has mean 100 and SD 15. IQ 130: z = 2. About 2.3% are higher.
• Adult male height: mean about 175 cm, SD about 7 cm. At 189 cm, z = 2 (taller than 97.7%).

<strong>Why so common: the Central Limit Theorem.</strong> Add up many small independent random effects and the total ends up bell-shaped, even if each effect is not. That is why noise (the sum of countless tiny jiggles) is nearly always Gaussian.

Use cases:
• Noise in an EEG amplifier: reading = signal + Gaussian noise.
• Quality control: "six sigma" means defects beyond 6 SD, about 3.4 per million.
• Flag unusual values: |z| &gt; 3 is rare (0.3%).
• Standardizing different scales by converting to z-scores before comparing.

Not everything is normal! Incomes, earthquake sizes, word frequencies and EEG power are skewed or follow power laws. Check a histogram before assuming a bell.`,
      memory: '68, 95, 99.7: say it like a phone number. Within one, two, three SDs.',
      shortcut: 'For z, remember: z = 1 is the 84th percentile, z = 2 the 97.7th, z = 3 the 99.9th. Handy for "how unusual is this?" in seconds.',
      examTip: 'The 95% interval uses 1.96 SDs, not exactly 2. Close enough for mental math, but use 1.96 in a formal calculation.',
      facts: ["68% within 1 SD", "95% within 1.96 SD", "99.7% within 3 SD", "z = (x - mean) / SD", "CLT: sums become normal", "Six sigma: 3.4 defects per million"]
    },
    {
      id: 'sampling-confidence', title: 'Sampling and Confidence Intervals', tags: ['stats'],
      chain: ["Sample, not everyone", "Sample mean wobbles", "Standard error = SD / sqrt(n)", "95% CI = mean +/- 1.96 SE", "4x data halves the wobble"]
,
      blurb: 'You cannot ask everyone, so you ask a few and say how wrong you might be. The square-root rule tells you how many few you need.',
      detail: `You rarely measure the whole population. You measure a <strong>sample</strong> and estimate. A different sample gives a slightly different answer, and the size of that wobble is the <strong>standard error</strong>:
<strong>SE = SD / sqrt(n)</strong>.

The big idea: <strong>quadruple the sample to halve the error</strong>. n = 100 gives SE = SD / 10. n = 400 gives SE = SD / 20. Improvement is painfully slow.

<strong>95% confidence interval</strong> for a mean: <strong>mean +/- 1.96 x SE</strong>.
• Sample of 100 people, mean height 175, SD 7: SE = 0.7. CI: 175 +/- 1.4, i.e. <strong>173.6 to 176.4</strong>.

Polls: for a proportion p, SE = sqrt(p(1-p)/n). With p = 0.5 and n = 1,000: SE = 0.0158, so margin of error = 1.96 x 0.0158 = <strong>+/- 3.1%</strong>. That is why polls usually have about 1,000 people and about 3% margin.

What "95% confident" means: if you repeated the whole study many times, 95% of the intervals built this way would contain the true value. It does NOT mean "95% chance this particular interval is right", a subtle point even many scientists fumble.

Bias beats size: a sample of 1 million from a biased source (an online poll that only fans answer) is worse than 1,000 randomly chosen people. <strong>Random sampling</strong> is the antidote.

Same math as <strong>EEG averaging</strong>: averaging N trials cuts noise by sqrt(N). 100 trials, 10 times cleaner. 10,000 trials needed for 100 times.

Quick sample-size thought: to cut the margin of error from 3% to 1.5%, you need 4,000 people, not 2,000.`,
      memory: 'Standard error shrinks with the SQUARE ROOT of n. Four times the data, half the doubt. Diminishing returns are baked in.',
      shortcut: 'Poll margin of error is about 1 / sqrt(n). 1,000 people: 1 / 31.6 = 3.2%. 2,500 people: 2%. Instant.',
      examTip: 'A bigger sample does not fix a biased sample. Random selection matters more than size.',
      facts: ["SE = SD / sqrt(n)", "95% CI = mean +/- 1.96 SE", "Poll of 1000: +/- 3.1%", "4x data = half the error", "Same math as EEG averaging", "Bias beats size"]
    },
    {
      id: 'hypothesis-correlation', title: 'P-values, Correlation and Not Fooling Yourself', tags: ['stats'],
      chain: ["Assume nothing is going on", "How surprising is the data?", "P-value = that surprise", "Correlation is not causation", "Many tests = false alarms"],
      blurb: 'How scientists decide if a result is real or luck, and the five ways everyone fools themselves, including me and you.',
      detail: `<strong>Hypothesis test</strong>: assume the boring explanation (<strong>null hypothesis</strong>: no effect). Compute how surprising your data would be if it were true. That probability is the <strong>p-value</strong>.

• p = 0.03 means: "if nothing were going on, data this extreme (or more) would show up 3% of the time." Typical cutoff: p &lt; 0.05.
• It is NOT "97% chance the effect is real". It is NOT the probability the null is true.

<strong>Correlation (r)</strong> ranges from -1 to +1: how well points follow a straight line. r = 0.9: tight uphill cloud. r = 0: no line (but maybe a curve!). r squared is the fraction of variation explained.

<strong>Correlation is not causation.</strong> Ice-cream sales and drownings both rise in summer. Heat is the hidden third factor (a <strong>confounder</strong>).

<strong>The multiple-comparisons trap</strong>: test 20 unrelated things at p &lt; 0.05 and the chance that at least one looks "significant" by luck is 1 - 0.95^20 = <strong>64%</strong>. Check 1,000 EEG features against a label and ~50 pass by pure chance. This is exactly how weak BCI papers get fooled.

Other traps:
• <strong>Overfitting</strong>: a model that memorizes noise. Fix: test on data it never saw (cross-validation).
• <strong>Selection bias</strong> and <strong>survivorship bias</strong> (only the planes that returned from WWII missions were studied, but the missing ones had the fatal holes).
• <strong>p-hacking</strong>: trying many analyses until one works.
• <strong>Statistically significant is not important</strong>: with a million samples, a tiny useless effect gets p &lt; 0.001.

Good habits: decide your test BEFORE looking, report effect sizes and confidence intervals, replicate, and correct for multiple tests (Bonferroni: divide the threshold by the number of tests).`,
      memory: 'P-value = "how embarrassed would the boring explanation be?" Small p means very embarrassed, so you doubt the boring one.',
      shortcut: 'Bonferroni in one line: running k tests? Use a threshold of 0.05 / k. For 20 tests, require p < 0.0025.',
      examTip: 'Never read p as "probability the hypothesis is true". It is the probability of the DATA given the null, which is a different thing (Bayes again).',
      facts: ["p = P(data this extreme | null)", "r from -1 to +1", "Correlation is not causation", "20 tests: 64% chance of a false hit", "Bonferroni: 0.05 / k", "Test on unseen data"]
    }
  ]
},
{
  id: 'graph-functions', icon: '🖼️', title: 'Graphs of Functions',
  subtitle: 'Seeing the shape tells you the story before you do any algebra.',
  concepts: [
    {
      id: 'parabolas', title: 'Parabolas', tags: ['func', 'poly'],
      chain: ["y = ax^2 + bx + c", "U shape or upside-down U", "Vertex at x = -b / 2a", "Axis of symmetry", "Throws and arcs"],
      blurb: 'The curve of a thrown ball, a satellite dish and a car headlight. Find the tip and you have found the answer to most problems.',
      detail: `The graph of <strong>y = a x^2 + b x + c</strong> is a <strong>parabola</strong>.
• a &gt; 0: opens up (a smile, minimum). a &lt; 0: opens down (a frown, maximum). Bigger |a| means narrower.
• <strong>Vertex</strong> (the tip) at <strong>x = -b / (2a)</strong>. Plug it back in for the y value.
• It is symmetric around the vertical line through the vertex.
• y-intercept: c. x-intercepts: the roots (quadratic formula).

Example: y = x^2 - 4x + 3.
• Vertex x = 4 / 2 = 2. y = 4 - 8 + 3 = -1. Vertex <strong>(2, -1)</strong>.
• Roots: (x - 1)(x - 3) = 0, so x = 1 and x = 3.
• y-intercept 3.

<strong>Vertex form</strong>: y = a (x - h)^2 + k, vertex at (h, k). Here y = (x - 2)^2 - 1. You get it by completing the square.

Ball thrown up at 20 m/s: h(t) = 20t - 4.9t^2.
• Vertex at t = 20 / 9.8 = 2.04 s (highest point), height = 20(2.04) - 4.9(2.04)^2 = <strong>20.4 m</strong>.
• Lands at t = 4.08 s.

Optimization shortcut: the max or min of a quadratic is always at the vertex. A farmer with 100 m of fence along a river: area = x(100 - 2x), vertex at x = 25, area 1,250 m^2.

Parabolic mirrors focus parallel rays to a point, so satellite dishes and telescopes use them.`,
      memory: 'Vertex = the turning point. It is exactly halfway between the two roots. Symmetry is free information.',
      shortcut: 'The vertex x is the AVERAGE of the two roots. Roots 1 and 3, vertex at 2. No formula needed once you have the roots.',
      examTip: 'The vertex gives the max or min. For "what is the biggest/smallest value" questions on a quadratic, go straight to the vertex.',
      facts: ["Vertex x = -b / 2a", "a > 0 opens up", "Roots: x-intercepts", "Vertex form a(x-h)^2 + k", "Ball: h = 20t - 4.9t^2 peaks at 20.4 m", "Dishes use parabolas"]
    },
    {
      id: 'exp-log-graphs', title: 'Exponential and Log Graphs', tags: ['func', 'expo'],
      chain: ["y = b^x: starts slow, explodes", "Passes through (0, 1)", "Never touches the x-axis", "Log is the mirror image", "Passes through (1, 0)"],
      blurb: 'Two curves that are secretly each other\'s reflection. One rockets upward, the other crawls.',
      detail: `<strong>Exponential y = b^x</strong> (b &gt; 1):
• Always positive, never reaches 0 (the x-axis is a <strong>horizontal asymptote</strong> on the left).
• Passes through <strong>(0, 1)</strong>, because b^0 = 1.
• Grows slowly at first, then rockets. y = 2^x: 1, 2, 4, 8, 16, 32...
• For 0 &lt; b &lt; 1 it is <strong>decay</strong>: starts high, falls toward 0.

<strong>Logarithm y = log_b(x)</strong>:
• Defined only for x &gt; 0. The y-axis is a <strong>vertical asymptote</strong>.
• Passes through <strong>(1, 0)</strong> and (b, 1).
• Rises, but slower and slower. log2: x = 1, 2, 4, 8 gives y = 0, 1, 2, 3.

They are <strong>inverses</strong>: reflect one across the line y = x to get the other. That is why 2^x and log2(x) mirror each other.

Spot the growth rate: for y = e^(rt), the slope at any point is r times y. Bigger y means steeper, the snowball feature.

Reading real curves:
• A bacterial growth plot: flat (lag), steep (exponential), flat again (saturation, called a logistic or S-curve).
• Drug concentration in blood: exponential decay after a dose.
• A capacitor charging: V = V0 (1 - e^(-t/tau)), a curve that rises quickly and levels off.

Transformations apply too: y = 2^(x - 3) + 1 is the standard curve moved right 3 and up 1, with its asymptote at y = 1.

Compare growth speeds for large x: log x grows slower than any power x^n, which grows slower than any exponential b^x. That ordering explains why exponential algorithms are hopeless and logarithmic ones are fast.`,
      memory: 'Exponential: "slow, slow, BOOM". Log: "BOOM, slow, slower". They are mirror twins across y = x.',
      shortcut: 'Two anchor points per curve: exponentials pass (0, 1), logs pass (1, 0). Sketch those and the asymptote, and you have the picture.',
      examTip: 'Exponentials have a horizontal asymptote, logs have a vertical one. Mixing them up is a favorite exam error.',
      facts: ["2^x passes (0, 1)", "log passes (1, 0)", "Exp: horizontal asymptote", "Log: vertical asymptote at x = 0", "Inverses mirror over y = x", "Growth order: log < power < exponential"]
    },
    {
      id: 'rational-reading-graphs', title: 'Rational Functions and Reading Any Graph', tags: ['func'],
      chain: ["Fraction of polynomials", "Zero in the bottom = trouble", "Vertical asymptote or hole", "Horizontal asymptote at the ends", "Read intercepts and symmetry"],
      blurb: 'Functions with a fraction. They have invisible walls (asymptotes). Plus a checklist to read any graph in 30 seconds.',
      detail: `A <strong>rational function</strong> is a polynomial divided by a polynomial. Example: f(x) = 1 / (x - 2).

• Where the denominator is 0, the function blows up: <strong>vertical asymptote</strong> at x = 2.
• If the same factor is also on top, you get a <strong>hole</strong> instead: (x^2 - 4) / (x - 2) = x + 2 with a hole at x = 2.
• Far left and right: <strong>horizontal asymptote</strong>.
  • Degree top &lt; degree bottom: y = 0.
  • Equal degrees: y = ratio of leading coefficients (3x^2 / 2x^2 gives y = 1.5).
  • Top bigger: no horizontal asymptote (slants or grows).

Examples in nature:
• Michaelis-Menten enzyme speed: v = Vmax S / (Km + S). Rises, then flattens at Vmax (horizontal asymptote).
• Inverse relationships like y = k / x: gas pressure vs volume.

<strong>30-second graph reading checklist</strong>:
1. <strong>Intercepts</strong>: where it crosses the axes.
2. <strong>Increasing or decreasing</strong> where?
3. <strong>Max/min points</strong> (peaks, valleys).
4. <strong>Asymptotes</strong> (walls it never crosses).
5. <strong>End behavior</strong>: what happens far left and right?
6. <strong>Symmetry</strong>: even functions are mirror images over the y-axis (f(-x) = f(x), like x^2, cos x). Odd functions have point symmetry about the origin (f(-x) = -f(x), like x^3, sin x).
7. <strong>Domain and range</strong>: which x and y values appear.

Also: the slope tells the rate, the area tells the total.

For data plots always read the axes first: units, scale (linear or log), and where the axis starts. Plenty of misleading charts just cut the y-axis.`,
      memory: 'Asymptote = an invisible wall the curve approaches but never touches. Hole = a missing pixel, a pothole in the road.',
      shortcut: 'Vertical asymptotes: set the denominator to zero. Horizontal asymptote: compare the highest powers on top and bottom.',
      examTip: 'If a factor cancels, it is a hole, not an asymptote. Factor top and bottom first, then decide.',
      facts: ["Denominator zero: asymptote or hole", "Deg top < bottom: y = 0", "Even: f(-x) = f(x)", "Odd: f(-x) = -f(x)", "Michaelis-Menten flattens at Vmax", "Check axes and scale first"]
    }
  ]
},
{
  id: 'trig', icon: '📐', title: 'Trigonometry',
  subtitle: 'Triangles, circles and waves. It all turns out to be the same thing.',
  concepts: [
    {
      id: 'right-triangle-trig', title: 'Right-Triangle Trig', tags: ['trig'],
      chain: ["Right triangle, one angle", "Opposite, adjacent, hypotenuse", "SOH CAH TOA", "Find sides from angles", "Find angles from sides"],
      blurb: 'Trigonometry started as a way to measure what you cannot reach, like the height of a tower or the distance to a ship.',
      detail: `In a right triangle, pick an angle theta. Name the sides: <strong>opposite</strong> (across from theta), <strong>adjacent</strong> (next to it), <strong>hypotenuse</strong> (longest, across from the right angle).

<strong>SOH CAH TOA</strong>:
• sin(theta) = Opposite / Hypotenuse
• cos(theta) = Adjacent / Hypotenuse
• tan(theta) = Opposite / Adjacent

Example: the 3-4-5 triangle (hypotenuse 5). The angle opposite the side 3: sin = 3/5 = 0.6, so theta = arcsin(0.6) = <strong>36.87 degrees</strong>.

<strong>Pythagoras</strong>: a^2 + b^2 = c^2. 3^2 + 4^2 = 25 = 5^2.

Real use: a 4 m ladder leans at 70 degrees to the ground. How high does it reach? Height = 4 x sin(70) = 4 x 0.940 = <strong>3.76 m</strong>. How far is the base from the wall? 4 x cos(70) = 1.37 m.

Angle of elevation: you stand 50 m from a tree and look up at 35 degrees. Height = 50 x tan(35) = 50 x 0.700 = <strong>35 m</strong>.

Inverse functions (arcsin, arccos, arctan, written sin^-1 etc.) find an angle from a ratio.

Special triangles (exact values):
• 45-45-90: sides 1, 1, sqrt(2). sin 45 = cos 45 = sqrt(2)/2 = 0.707.
• 30-60-90: sides 1, sqrt(3), 2. sin 30 = 1/2, cos 30 = sqrt(3)/2 = 0.866.

Physics link: splitting a force or velocity into x and y components uses exactly this: Fx = F cos(theta), Fy = F sin(theta).`,
      memory: 'SOH CAH TOA: Sine = Opposite over Hypotenuse, Cosine = Adjacent over Hypotenuse, Tangent = Opposite over Adjacent.',
      shortcut: 'Small-angle shortcut: for angles under about 10 degrees (in radians), sin(x) is about x and tan(x) is about x. 5 degrees = 0.0873 rad, sin 5 degrees = 0.0872.',
      examTip: 'Check your calculator mode! Degrees versus radians is the most common reason a trig answer looks absurd.',
      facts: ["SOH CAH TOA", "3-4-5 triangle", "sin 30 = 0.5", "sin 45 = 0.707", "cos 30 = 0.866", "Small angle: sin x is about x"]
    },
    {
      id: 'unit-circle-radians', title: 'The Unit Circle and Radians', tags: ['trig'],
      chain: ["Circle of radius 1", "Angle is the arc length", "Point = (cos, sin)", "2 pi radians = full turn", "Signs by quadrant"],
      blurb: 'Pull trig out of triangles and onto a circle. Now it works for any angle, and sine and cosine become smooth, repeating waves.',
      detail: `The <strong>unit circle</strong> has radius 1, centered at the origin. For an angle theta from the positive x-axis, the point on the circle is <strong>(cos theta, sin theta)</strong>. That is the real definition, and works for angles of any size, even negative ones.

<strong>Radians</strong>: angle = arc length / radius. A full circle = <strong>2 pi</strong> radians = 360 degrees.
• 180 degrees = pi. 90 = pi/2. 60 = pi/3. 45 = pi/4. 30 = pi/6.
• 1 radian = about 57.3 degrees.
• Convert: degrees x pi / 180 = radians.

Key values:
| angle | sin | cos |
| 0 | 0 | 1 |
| 30 (pi/6) | 1/2 | sqrt(3)/2 |
| 45 (pi/4) | sqrt(2)/2 | sqrt(2)/2 |
| 60 (pi/3) | sqrt(3)/2 | 1/2 |
| 90 (pi/2) | 1 | 0 |

Signs by quadrant (ASTC, "All Students Take Calculus"): Q1 all positive, Q2 only sin, Q3 only tan, Q4 only cos.

<strong>Pythagoras on the circle</strong>: x^2 + y^2 = 1 gives <strong>sin^2 + cos^2 = 1</strong>.

Why radians? They make calculus clean: the derivative of sin(x) is cos(x) only if x is in radians. Also, arc length = r x theta, and angular speed omega in rad/s links directly to frequency: omega = 2 pi f.

Periodic: adding 2 pi (a full turn) lands you back at the same spot, so sin(x + 2pi) = sin(x). That is why waves repeat.`,
      memory: 'Hand trick for the 0 to 90 values: sin goes sqrt(0)/2, sqrt(1)/2, sqrt(2)/2, sqrt(3)/2, sqrt(4)/2 = 0, 1/2, 0.707, 0.866, 1. Cosine runs the list backwards.',
      shortcut: 'Memorize ONE triangle row: sin of 0, 30, 45, 60, 90 = 0, 1/2, 0.707, 0.866, 1. Cosine is the same list reversed.',
      examTip: 'Radians are not "weird degrees". They are the natural unit, where 1 radian means the arc length equals the radius.',
      facts: ["2 pi rad = 360 degrees", "Point = (cos, sin)", "sin^2 + cos^2 = 1", "30 degrees = pi/6", "1 rad = 57.3 degrees", "omega = 2 pi f"]
    },
    {
      id: 'sine-waves-trig', title: 'Sine Waves and Trig Graphs', tags: ['trig', 'func'],
      chain: ["Sine graph = height on the circle", "Repeats every 2 pi", "y = A sin(B x + C) + D", "A: height, B: speed", "Models every wave"],
      blurb: 'Walk around a circle and plot your height over time: you get a sine wave. Sound, light, AC power and brainwaves are all this curve.',
      detail: `Plot sin(x) against x and you get a smooth wave from -1 to 1, repeating every 2 pi. Cosine is the same wave shifted left by pi/2.

<strong>General form: y = A sin(B x + C) + D</strong>
• <strong>A</strong> = amplitude (height from middle to peak).
• <strong>Period</strong> = 2 pi / B. Bigger B, faster wave.
• <strong>C / B</strong> = phase shift (how far it slides).
• <strong>D</strong> = vertical shift (the middle line).

In time form: <strong>y = A sin(2 pi f t + phi)</strong>, with frequency f in Hz, period T = 1 / f.

Examples:
• Mains AC: 230 V RMS means peak = 230 x 1.414 = <strong>325 V</strong>. V(t) = 325 sin(2 pi x 50 t). Period 20 ms.
• EEG alpha: 10 Hz, 20 microvolt peak: 20 sin(2 pi x 10 t). Period 100 ms.
• Concert A: 440 Hz.

<strong>RMS</strong> = peak / sqrt(2) = 0.707 x peak. It is the "effective" value, the DC voltage that gives the same heating.

<strong>Adding sines</strong>: two waves of the same frequency but different phases add to another sine. Two slightly different frequencies make <strong>beats</strong>.

<strong>Tangent graph</strong>: repeats every pi, with vertical asymptotes where cos = 0 (at 90 degrees).

Fourier idea (later in Physics): ANY repeating wave is a sum of sines. So these simple curves are the alphabet of all signals, and filters in electronics tune in or out the frequency you want.

Check a graph's formula in 4 questions: how tall (A), how long a cycle (period), where does it start (phase), where is its middle (D)?`,
      memory: 'A = how tall, B = how fast, C = where it starts, D = where its middle is. Four dials on one wave.',
      shortcut: 'Peak = RMS x 1.414. So a "12 V AC" supply peaks at about 17 V. Quick, and it saves components from being under-rated.',
      examTip: 'Period = 2 pi / B. Frequency = B / (2 pi). Do not forget the 2 pi when converting radians per second to Hz.',
      facts: ["Period = 2 pi / B", "y = A sin(2 pi f t + phi)", "RMS = peak / sqrt(2)", "230 V RMS peaks at 325 V", "Alpha: 10 Hz = 100 ms period", "Fourier: waves are sums of sines"]
    },
    {
      id: 'identities-laws', title: 'Identities and the Laws of Sines and Cosines', tags: ['trig'],
      chain: ["sin^2 + cos^2 = 1", "Angle-sum formulas", "Double angle", "Law of sines", "Law of cosines for any triangle"],
      blurb: 'The shortcuts that let you simplify messy trig and solve triangles that are not right-angled.',
      detail: `<strong>Core identities</strong>
• <strong>sin^2(x) + cos^2(x) = 1</strong> (the workhorse, from Pythagoras).
• tan x = sin x / cos x.
• <strong>Double angle</strong>: sin(2x) = 2 sin x cos x. cos(2x) = cos^2 x - sin^2 x = 1 - 2 sin^2 x.
• <strong>Angle sum</strong>: sin(a + b) = sin a cos b + cos a sin b. cos(a + b) = cos a cos b - sin a sin b.

Why you care: multiplying two sine waves gives sums and differences of frequencies. sin a sin b = [cos(a - b) - cos(a + b)] / 2. This is the heart of <strong>radio mixing</strong> and also why a nonlinear effect creates beat tones.

Power form: sin^2 x = (1 - cos 2x) / 2. That means the power of a sine wave has an average of 1/2 (the reason for RMS = peak / sqrt 2).

<strong>For any triangle</strong> (sides a, b, c opposite angles A, B, C):
• <strong>Law of sines</strong>: a / sin A = b / sin B = c / sin C. Use when you know an angle and its opposite side.
• <strong>Law of cosines</strong>: <strong>c^2 = a^2 + b^2 - 2ab cos C</strong>. Pythagoras with a correction. If C = 90 degrees, cos C = 0 and you get plain Pythagoras.

Example: two sides 5 and 7 with the angle 60 degrees between them. Third side: c^2 = 25 + 49 - 2(5)(7)(0.5) = 39, so c = <strong>6.24</strong>.

Use cases: surveying and GPS (trilateration), navigation, physics (adding forces at angles, interference), 3D graphics.

Triangle area (two sides and the included angle): (1/2) a b sin C. For the triangle above: 0.5 x 5 x 7 x 0.866 = 15.2.`,
      memory: 'Law of cosines is Pythagoras wearing a "correction coat". When the angle is 90 degrees, the coat is zero.',
      shortcut: 'Check the identity sin^2 + cos^2 = 1 whenever you compute both from the same angle. If it is not 1, a button was pressed wrong.',
      examTip: 'Pick the law by what you know: angle + opposite side available, use sines. Two sides + included angle, use cosines.',
      facts: ["sin^2 + cos^2 = 1", "sin 2x = 2 sin x cos x", "c^2 = a^2 + b^2 - 2ab cos C", "a/sin A = b/sin B", "Area = (1/2) a b sin C", "Mixing creates sum and difference frequencies"]
    }
  ]
},
{
  id: 'linalg', icon: '🧱', title: 'Matrices & Vectors',
  subtitle: 'Arrows and grids of numbers. The language of graphics, machine learning and every big system of equations.',
  concepts: [
    {
      id: 'vectors-dot-cross', title: 'Vectors, Dot and Cross Product', tags: ['linalg'],
      chain: ["Vector = list of numbers", "Length = sqrt(sum of squares)", "Dot product measures alignment", "Zero dot = perpendicular", "Cross gives a perpendicular vector"],
      blurb: 'A vector is an arrow, or just a list of numbers. The dot product tells you how much two arrows agree, and it powers recommendation engines and EEG classifiers.',
      detail: `A <strong>vector</strong> has direction and size. In coordinates: v = (3, 4). Length (magnitude): <strong>|v| = sqrt(3^2 + 4^2) = 5</strong>.

Add component by component: (1, 2) + (3, 4) = (4, 6). Scale: 2 x (1, 2) = (2, 4).

<strong>Dot product</strong>: <strong>a . b = a1 b1 + a2 b2 + ... = |a| |b| cos(theta)</strong>.
• a = (1, 2, 3), b = (4, -5, 6): 4 - 10 + 18 = <strong>12</strong>.
• Dot = 0 means <strong>perpendicular</strong> (orthogonal).
• Large positive = pointing the same way. Negative = opposing.
• Angle: cos(theta) = (a . b) / (|a| |b|).

<strong>Cosine similarity</strong> = cos(theta). Used to compare documents, genes, and any list of features: 1 = identical direction, 0 = unrelated, -1 = opposite.

<strong>Cross product</strong> (3D): a x b is a vector perpendicular to both, with size |a||b| sin(theta) (the area of the parallelogram). Magnetic force F = q v x B and torque = r x F use it.

<strong>Projection</strong>: the part of a along b = (a . b / |b|^2) b.

Uses:
• Physics: work = F . d (force dotted with displacement).
• <strong>EEG/BCI</strong>: a linear classifier computes w . x + b: a dot product between a weight vector and a feature vector.
• Machine learning: all features are vectors, and "distance" between two samples is |a - b|.
• Graphics: lighting uses the dot of the surface normal and the light direction.

Normalize a vector: divide by its length to get a unit vector (length 1).`,
      memory: 'Dot product = "agreement score". Same direction: big and positive. Perpendicular: zero. Opposite: negative.',
      shortcut: 'Two vectors are perpendicular exactly when the dot product is 0. (2, 3) and (-3, 2): -6 + 6 = 0. Instant check, no angles.',
      examTip: 'The dot product gives a NUMBER. The cross product gives a VECTOR (and only exists in 3D in the simple form).',
      facts: ["|v| = sqrt(sum of squares)", "a.b = sum of products", "a.b = |a||b|cos(theta)", "Dot = 0: perpendicular", "Cosine similarity compares direction", "Cross is perpendicular to both"]
    },
    {
      id: 'matrix-basics', title: 'Matrices and Multiplication', tags: ['linalg'],
      chain: ["Matrix = grid of numbers", "Size: rows x columns", "Add same-size matrices", "Multiply rows by columns", "Order matters (AB is not BA)"],
      blurb: 'A matrix is a spreadsheet that can transform space. Multiplying them is the one skill that unlocks graphics, neural networks and circuit solvers.',
      detail: `A <strong>matrix</strong> is a rectangular grid. A 2 x 3 matrix has 2 rows and 3 columns.

<strong>Add/subtract</strong>: same size, entry by entry. <strong>Scalar multiply</strong>: multiply every entry.

<strong>Matrix multiplication</strong>: (m x n) times (n x p) gives (m x p). Each entry = <strong>row of A dot column of B</strong>. The inner sizes must match.

Example:
A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]
• Top-left: 1x5 + 2x7 = 19. Top-right: 1x6 + 2x8 = 22.
• Bottom-left: 3x5 + 4x7 = 43. Bottom-right: 3x6 + 4x8 = 50.
• AB = <strong>[[19, 22], [43, 50]]</strong>.

Not commutative: BA = [[23, 34], [31, 46]]. Different! (Order matters, like putting on socks then shoes.)

<strong>Identity matrix I</strong>: ones on the diagonal, zeros elsewhere. AI = A.

<strong>Transpose</strong> (A^T): flip over the diagonal. Rows become columns.

<strong>Systems of equations as matrices</strong>: x + y = 10 and x - y = 2 become [[1, 1], [1, -1]] times (x, y) = (10, 2). Written A x = b.

Why matrices matter:
• A matrix transforms vectors: rotation, scaling, shear. Rotating by angle theta: [[cos, -sin], [sin, cos]].
• Neural networks are layers of matrix multiplications.
• Image = a matrix of pixels. EEG recording = a matrix (channels x time samples).
• Spatial filters (CAR, CSP in the Neuro course) are just matrices applied to the channel data.
• Cost: multiplying two n x n matrices takes about n^3 steps. GPUs are built for exactly this.`,
      memory: 'Row times column, always. Think "go across the first, down the second". Size check: (m x n)(n x p), the middle numbers must match and vanish.',
      shortcut: 'Before multiplying, check sizes. If the inner dimensions do not match, the product does not exist. It saves you from doing useless work.',
      examTip: 'AB is generally NOT equal to BA. Never swap the order unless you have checked.',
      facts: ["(m x n)(n x p) = (m x p)", "Row dot column", "AB is not BA", "Identity: AI = A", "Transpose flips rows and columns", "EEG data = channels x time"]
    },
    {
      id: 'determinants-inverses', title: 'Determinants and Inverses', tags: ['linalg'],
      chain: ["Determinant = scale factor", "2x2: ad - bc", "Zero determinant: squashed flat", "Inverse undoes the matrix", "Solve Ax = b with A^-1"],
      blurb: 'The determinant says if a matrix keeps its information or crushes it. The inverse is the undo button.',
      detail: `<strong>Determinant of a 2x2</strong>: for [[a, b], [c, d]], <strong>det = ad - bc</strong>.
• [[2, 1], [5, 3]]: det = 6 - 5 = <strong>1</strong>.

Meaning: the determinant is the <strong>area scale factor</strong> of the transformation (and volume in 3D). A det of 3 triples areas. A negative det flips orientation. <strong>Det = 0</strong>: the matrix flattens space onto a line, information is lost, and no inverse exists (singular).

<strong>Inverse of a 2x2</strong>: <strong>A^-1 = (1 / det) x [[d, -b], [-c, a]]</strong>.
• For [[2, 1], [5, 3]]: A^-1 = [[3, -1], [-5, 2]].
• Check: A x A^-1 = [[6 - 5, -2 + 2], [15 - 15, -5 + 6]] = I.

<strong>Solving a system</strong>: A x = b gives x = A^-1 b.
• x + 2y = 5, 3x + 4y = 11: A = [[1, 2], [3, 4]], det = -2, A^-1 = [[-2, 1], [1.5, -0.5]]. x = A^-1 (5, 11) = (-10 + 11, 7.5 - 5.5) = <strong>(1, 2)</strong>.

For large systems, computers do not form the inverse. They use <strong>Gaussian elimination</strong> (row reduction), which is the same as the elimination you did in the Systems section, just organized.

Singular matrices happen when equations are redundant (the same line) or contradictory (parallel lines). In data analysis, nearly-singular matrices (columns almost copies of each other) make results unstable. Example: two EEG electrodes picking up nearly identical signals.

Properties: det(AB) = det(A) det(B). (AB)^-1 = B^-1 A^-1 (order reverses, like undoing socks then shoes: shoes off first).`,
      memory: 'Det = how much the matrix stretches area. Zero = it flattens the whole plane to a line, so nobody can unflatten it.',
      shortcut: 'For a 2x2, swap the diagonal, negate the other two, divide by the determinant. 10 seconds to a full inverse.',
      examTip: 'No inverse when the determinant is 0. Always compute it first. It tells you if the system has a unique solution.',
      facts: ["det = ad - bc", "det 0: singular, no inverse", "2x2 inverse: swap, negate, divide", "A x = b gives x = A^-1 b", "(AB)^-1 = B^-1 A^-1", "det(AB) = det A x det B"]
    },
    {
      id: 'eigen-intuition', title: 'Eigenvectors: The Directions That Survive', tags: ['linalg'],
      chain: ["Matrix transforms vectors", "Most change direction", "Eigenvectors only get stretched", "Stretch factor = eigenvalue", "PCA finds the biggest ones"],
      blurb: 'Most arrows get twisted when you apply a matrix. A few special ones just get longer or shorter. Those are the eigenvectors, and they are the hidden skeleton of the matrix.',
      detail: `Apply a matrix A to a vector v. Usually v changes direction. But for special vectors:
<strong>A v = lambda v</strong>
The vector is only <strong>scaled</strong> by lambda (the <strong>eigenvalue</strong>). v is an <strong>eigenvector</strong>.

Simple example: A = [[2, 0], [0, 3]]. Vector (1, 0) becomes (2, 0): eigenvalue 2. Vector (0, 1) becomes (0, 3): eigenvalue 3.

Finding them: solve <strong>det(A - lambda I) = 0</strong>.
• A = [[2, 1], [1, 2]]: (2 - l)^2 - 1 = 0, so l = 1 or l = 3. Eigenvectors: (1, -1) for 1 and (1, 1) for 3.

Why it matters (the reasons people care):
• <strong>PCA</strong> (principal component analysis): the eigenvectors of a data covariance matrix point along the directions with the most variance. The biggest eigenvalue = the most important direction. Used to compress data and visualize high-dimensional datasets, like thousands of gene expression values.
• <strong>EEG/BCI</strong>: CSP spatial filters (Neuro course) come from an eigenvalue problem. ICA and noise removal use similar ideas.
• <strong>Stability</strong>: a system dx/dt = A x is stable if all eigenvalues have negative real parts. The same reasoning tells you whether a gene circuit settles or oscillates.
• <strong>Google PageRank</strong>: the dominant eigenvector of the web's link matrix.
• <strong>Markov chains</strong>: long-run probabilities are the eigenvector with eigenvalue 1.
• Vibrations: the eigenvalues give a structure's natural frequencies (resonance).

You will rarely compute these by hand. You will often interpret them: "the first component explains 60% of the variance."`,
      memory: 'Eigenvector = the arrow that keeps pointing the same way no matter how the matrix pushes. Eigenvalue = how much it gets stretched.',
      shortcut: 'For a 2x2, the eigenvalues add up to the TRACE (a + d) and multiply to the DETERMINANT. For [[2,1],[1,2]]: sum 4, product 3, so 1 and 3.',
      examTip: 'In PCA, big eigenvalue = lots of variance = important direction. The ratio of an eigenvalue to the total tells you how much information it holds.',
      facts: ["A v = lambda v", "det(A - lambda I) = 0", "Sum of eigenvalues = trace", "Product = determinant", "PCA uses covariance eigenvectors", "Stable if real parts are negative"]
    }
  ]
},
{
  id: 'calculus', icon: '∫', title: 'Calculus Intro',
  subtitle: 'The math of change. Slopes of curves, and areas under them, with no heavy machinery.',
  concepts: [
    {
      id: 'limits-rates', title: 'Rates of Change and Limits', tags: ['calc'],
      chain: ["Average speed over an interval", "Shrink the interval", "Approach one number", "That is the limit", "Instant rate = derivative"],
      blurb: 'What is your speed at exactly one instant? You cannot divide zero distance by zero time, so we sneak up on it. That sneaking is a limit.',
      detail: `A speedometer shows your speed <em>right now</em>, but speed = distance / time needs a stretch of time. Calculus solves this: take shorter and shorter intervals and see what the average speed approaches.

<strong>Example</strong>: a ball drops, distance d = 5 t^2 (meters, rough).
• Average speed from t = 1 to t = 2: (20 - 5) / 1 = 15 m/s.
• From 1 to 1.1: (6.05 - 5) / 0.1 = 10.5 m/s.
• From 1 to 1.01: (5.1005 - 5) / 0.01 = 10.05 m/s.
• Approaching <strong>10 m/s</strong> at t = 1. That number is the instantaneous speed.

A <strong>limit</strong> is the value a function approaches as the input approaches some point: lim (x to a) f(x) = L.

Classic: (x^2 - 1) / (x - 1) at x = 1 gives 0/0 (undefined!). But factor: (x - 1)(x + 1) / (x - 1) = x + 1, so as x approaches 1 the value approaches <strong>2</strong>. The hole is at x = 1, but the limit exists.

The <strong>derivative</strong> is just this idea made precise: <strong>f'(x) = lim (h to 0) of [f(x + h) - f(x)] / h</strong>.

Geometric picture: the average rate is the slope of a line cutting the curve at two points (a <strong>secant</strong>). Slide the second point closer and the secant becomes the <strong>tangent</strong>, touching at one point. The derivative is the tangent's slope.

Newton and Leibniz invented this (separately) in the late 1600s, and a long priority feud followed.

Where it matters: velocity from position, current from charge (I = dQ/dt), growth rate from population, reaction rate from concentration.`,
      memory: 'Limit = zooming into a curve until it looks like a straight line. The slope of that line is the instant rate.',
      shortcut: 'For polynomials you almost never need the limit definition. Learn the power rule (next card) and use limits only to understand why it works.',
      examTip: 'A limit cares about where the function is HEADING, not what happens exactly at the point. A hole can exist and the limit can still be fine.',
      facts: ["Limit = value approached", "Derivative = limit of slopes", "Secant becomes tangent", "(x^2-1)/(x-1) to 2 at x = 1", "Newton and Leibniz", "I = dQ/dt"]
    },
    {
      id: 'derivatives', title: 'Derivatives and the Power Rule', tags: ['calc'],
      chain: ["Derivative = slope function", "Power rule: n x^(n-1)", "Sum and constant rules", "Product and chain rules", "Common derivatives to memorize"],
      blurb: 'Five rules turn "find the slope of any curve" from a big limit into a quick mechanical step.',
      detail: `The derivative f'(x) (or dy/dx) gives the slope at each point.

<strong>The rules</strong>
• <strong>Power rule</strong>: d/dx x^n = <strong>n x^(n-1)</strong>. x^3 becomes 3x^2. x becomes 1. A constant becomes 0.
• <strong>Constant multiple</strong>: d/dx (c f) = c f'. So 5x^2 becomes 10x.
• <strong>Sum</strong>: differentiate each term. x^3 + 4x - 7 becomes 3x^2 + 4.
• <strong>Product rule</strong>: (fg)' = f'g + fg'.
• <strong>Chain rule</strong>: (f(g(x)))' = f'(g(x)) x g'(x). Differentiate the outside, then multiply by the derivative of the inside. (x^2 + 1)^3 becomes 3(x^2 + 1)^2 x 2x.

<strong>Must-know derivatives</strong>
• e^x becomes e^x (the only function that is its own slope).
• ln x becomes 1/x.
• sin x becomes cos x. cos x becomes -sin x (in radians!).
• e^(kx) becomes k e^(kx).

Interpretation:
• Position x(t): derivative = velocity, second derivative = acceleration.
• f'(x) &gt; 0: function increasing. f'(x) &lt; 0: decreasing. f'(x) = 0: flat spot (peak, valley, or pause).

Example: position x(t) = 5t^2 gives v = 10t, a = 10 (matches earlier: speed 10 at t = 1).

Check exponentials: V(t) = V0 e^(-t/tau) (a discharging capacitor). dV/dt = -(V0/tau) e^(-t/tau) = -V / tau. The rate of fall is proportional to V. That is the definition of exponential decay.

Concavity: the second derivative tells if the curve bends up (f'' &gt; 0, a smile) or down (f'' &lt; 0, a frown).`,
      memory: 'Power rule in plain words: bring the power down in front, then lower the power by one. x^5 becomes 5x^4.',
      shortcut: 'For e^(kx), the derivative is k times itself. The sign of k tells you growth or decay. That one fact solves most rate problems in biology and electronics.',
      examTip: 'Do not forget the chain rule: the derivative of sin(3x) is 3 cos(3x), not cos(3x). The inside matters.',
      facts: ["d/dx x^n = n x^(n-1)", "d/dx e^x = e^x", "d/dx sin x = cos x", "d/dx ln x = 1/x", "Product rule: f'g + fg'", "f' = 0: flat spot"]
    },
    {
      id: 'optimization', title: 'Optimization: Finding the Best', tags: ['calc'],
      chain: ["Write a formula for what you want", "Take the derivative", "Set it to zero", "Check max or min", "Use the answer"],
      blurb: 'Cheapest, fastest, biggest, strongest. At the best point, the slope is zero, so the derivative tells you where it is.',
      detail: `At a peak or valley of a smooth curve, the slope is <strong>zero</strong>. So to find a maximum or minimum: set <strong>f'(x) = 0</strong> and solve.

<strong>Recipe</strong>
1. Write what you want to optimize as a function of ONE variable.
2. Differentiate. Set to 0. Solve.
3. Check it is a max or min (second derivative, or test points nearby, or compare with the endpoints).
4. Answer the original question with units.

<strong>Example: the fence.</strong> 100 m of fencing, make a rectangle of biggest area.
• Sides x and y: 2x + 2y = 100, so y = 50 - x.
• Area A = x(50 - x) = 50x - x^2.
• A' = 50 - 2x = 0, so x = 25. Then y = 25.
• Max area = 25 x 25 = <strong>625 m^2</strong>. A square wins.

<strong>Example: a can.</strong> Minimizing material for a fixed volume gives height = diameter. That is why soup cans look roughly like that.

<strong>Check with second derivative</strong>: A'' = -2 &lt; 0, a frown, so it is a maximum.

Beyond geometry:
• <strong>Machine learning</strong> trains by minimizing an error function. <strong>Gradient descent</strong>: repeatedly step downhill along the slope. Every neural network, every BCI classifier fit, uses this idea.
• Business: maximize profit, minimize cost.
• Nature: light takes the path of least time (Fermat's principle) and that gives Snell's law.
• Fitting a line to data: <strong>least squares</strong> sets the derivative of the total squared error to zero.

Warning: f' = 0 can also mean a flat inflection point (like x^3 at 0), so check.`,
      memory: 'Top of a hill: the ground is flat for an instant. Flat means slope zero, so derivative zero. That is the whole trick.',
      shortcut: 'Rectangle with fixed perimeter: a square gives the biggest area. Fixed area: a square gives the smallest perimeter. Many "best shape" answers are the symmetric one.',
      examTip: 'Do not forget the constraint. You need ONE variable before differentiating, so use the constraint to eliminate the other.',
      facts: ["Set f'(x) = 0", "f'' < 0: maximum", "100 m fence: 25 x 25 = 625 m^2", "Gradient descent trains models", "Least squares: derivative zero", "Check endpoints"]
    },
    {
      id: 'integrals', title: 'Integrals: Adding Up Slices', tags: ['calc'],
      chain: ["Chop area into thin strips", "Add them up", "Integral = area under the curve", "Reverse of derivative", "Total from rate"],
      blurb: 'The derivative gives you the rate from a total. The integral goes the other way: add up all the little bits of a rate to get the total.',
      detail: `Imagine the area under a curve cut into thin vertical strips. Add them up: that is the <strong>definite integral</strong>, written <strong>integral from a to b of f(x) dx</strong>.

<strong>Fundamental Theorem of Calculus</strong>: if F is an <strong>antiderivative</strong> (F' = f), then
<strong>integral from a to b of f(x) dx = F(b) - F(a)</strong>.

So integrating is undoing differentiating.

<strong>Power rule backwards</strong>: integral of x^n = <strong>x^(n+1) / (n+1)</strong> (+ C), for n not equal to -1.
• Integral of x^2 = x^3 / 3.
• Area under y = x^2 from 0 to 3: 27/3 - 0 = <strong>9</strong>.

Other antiderivatives:
• Integral of e^x = e^x. Integral of 1/x = ln|x|. Integral of cos x = sin x. Integral of sin x = -cos x.
• The "+ C" is an unknown constant for the indefinite version, because constants vanish when you differentiate.

<strong>Physics meaning</strong>
• Area under a velocity-time graph = distance (matches the kinematics graphs).
• Area under force over distance = work.
• Area under power over time = energy (a battery's total energy is the integral of power).
• Area under a current-time curve = charge.

Example: a car speeds up with v = 2t (m/s). Distance in 5 s = integral of 2t dt = t^2 = 25 m.

<strong>Average value</strong> of f over [a, b] = (1 / (b - a)) x integral. RMS values are integrals in disguise.

<strong>Probability link</strong>: for the bell curve, probability is the AREA under it. 68% within 1 SD is an integral.

Numerical shortcut: when you cannot integrate by hand, computers add up trapezoids. A spreadsheet SUM of value x step is already an approximation.`,
      memory: 'Derivative = zoom in to get the slope. Integral = zoom out and add up all the slices. They are opposites, like multiplication and division.',
      shortcut: 'Rough areas: split the region into rectangles and triangles, add them. On a v-t graph, triangle = (1/2) base x height. Great for quick sanity checks.',
      examTip: 'Area BELOW the axis counts as negative in a definite integral. Total area and net area are different questions.',
      facts: ["Integral = area under curve", "FTC: F(b) - F(a)", "Integral of x^n = x^(n+1)/(n+1)", "Area of x^2 from 0 to 3 = 9", "Power over time = energy", "Probability = area under the density"]
    }
  ]
},
{
  id: 'bioinfo', icon: '🧬', title: 'Math for Bioinformatics',
  subtitle: 'Counting DNA, comparing sequences and reading scores. Links straight to the BioChem course.',
  concepts: [
    {
      id: 'sequence-counting', title: 'Counting Sequences and Random Matches', tags: ['bio', 'prob'],
      chain: ["4 letters in DNA", "k letters = 4^k words", "20 amino acids = 20^k", "Random matches are expected", "Short motifs match by luck"],
      blurb: 'How many different DNA words exist, and how often a short word shows up in a genome purely by accident. Spoiler: more than you would think.',
      detail: `DNA has 4 letters, so a word of length k has <strong>4^k</strong> possibilities.
• 4^4 = 256. 4^6 = 4,096. 4^10 = 1,048,576. 4^12 = 16,777,216 (16.8 million). 4^20 = about 10^12.

Proteins use 20 amino acids: <strong>20^k</strong>. A 10-residue peptide has 20^10 = about 10^13 possibilities. A 100-residue protein: 20^100 = 10^130 (more than atoms in the universe, about 10^80).

<strong>Expected random matches</strong>: in a genome of length G, a specific word of length k (with random letters) shows up about <strong>G / 4^k</strong> times by chance.
• B. subtilis genome: G = 4.2 million (4.2 x 10^6).
• A 6-letter site (like a restriction enzyme site): 4.2e6 / 4096 = about <strong>1,000</strong> copies. That is why enzymes cut a genome into many pieces.
• A 12-letter site: 4.2e6 / 16.8e6 = about <strong>0.25</strong>. Likely unique, but not guaranteed.
• A 20-letter guide (like CRISPR targeting): 4.2e6 / 1.1e12 = 4 x 10^-6. Almost surely unique, which is why 20 letters is a good address length.

Real genomes are not random (some words are far more common), but this is the right back-of-the-envelope.

Both strands count: a site can appear on either strand, so double the count for non-palindromic words.

Larger picture:
• Human genome: 3.2 billion letters. A random 16-mer: 3.2e9 / 4.3e9 = 0.75 expected copies. A 20-mer: about 0.003.
• <strong>k-mers</strong> (all words of length k) are the base for genome assembly and fast search tools.
• Information content: each DNA letter is 2 bits (log2 4). A genome of 4.2 Mb is 8.4 million bits, about 1 MB. A bacterium whole genome fits on a floppy disk.

Binomial link: the number of random matches in a genome follows the binomial distribution (many tries, tiny probability, so approximately Poisson with mean G / 4^k).`,
      memory: '4 letters, k positions: multiply 4 by itself k times. Every extra letter makes the word 4 times rarer.',
      shortcut: 'Each extra base multiplies rarity by 4. For genome size G, you need a word of length k where 4^k is much larger than G. For 4 million, k = 12 gets you to about 17 million.',
      examTip: 'Expected matches is G / 4^k, not 1 / 4^k. A rare word in a big genome can still appear many times.',
      facts: ["4^k DNA words", "4^10 = 1,048,576", "20^k protein words", "Expected matches = G / 4^k", "12-mer in 4.2 Mb: 0.25", "DNA letter = 2 bits"]
    },
    {
      id: 'alignment-dp', title: 'Sequence Alignment and Dynamic Programming', tags: ['bio'],
      chain: ["Compare two sequences", "Score matches, mismatches, gaps", "Build a score table", "Each cell uses its neighbors", "Trace back the best path"],
      blurb: 'How do you compare two DNA strings that are almost the same? Slide them around, score them, and let a table do the thinking.',
      detail: `<strong>Alignment</strong> lines up two sequences to show where they match, differ, or have insertions and deletions (gaps).

Scoring (simple example): <strong>match +1, mismatch -1, gap -2</strong>.

Align GATTACA with GCATGCU? Let's do a smaller one: <strong>GAT</strong> vs <strong>GT</strong>.
• Option 1: GAT / G-T: G match (+1), A vs gap (-2), T match (+1) = <strong>0</strong>.
• Option 2: GAT / GT-: G match +1, A vs T mismatch -1, T vs gap -2 = -2.
Option 1 wins.

Brute-forcing all alignments explodes exponentially. <strong>Dynamic programming</strong> (Needleman-Wunsch for global, Smith-Waterman for local alignment) fills a table:
• Row = letters of sequence 1, column = letters of sequence 2.
• Each cell = the best of: diagonal (match or mismatch), from above (gap), from left (gap).
• The bottom-right cell holds the best total score. Trace back to recover the alignment.
• Cost: about <strong>m x n</strong> steps. Two 1,000-letter sequences: a million cells, instant.

<strong>Edit distance (Levenshtein)</strong> is the same idea counting the fewest insertions, deletions and substitutions to turn one string into another. kitten to sitting: 3 edits. Spellcheckers use it.

Real tools:
• <strong>BLAST</strong>: a fast heuristic that finds similar sequences in huge databases by using short seed words (k-mers) first.
• Real scoring uses a <strong>substitution matrix</strong> (BLOSUM62 for proteins) where similar amino acids score better than random pairs.

Why it matters: similar sequences usually mean related function or ancestry. A gene that looks 90% identical to a known one probably does the same job.

Beyond biology: diff tools for code, plagiarism detection and spelling correction all use alignment-style tables.`,
      memory: 'Dynamic programming = solve small pieces once, store the answers in a table, and reuse them. No repeated work.',
      shortcut: 'Fill a table cell by looking only at three neighbors (up, left, diagonal). The best of the three plus the move cost is your cell. No guessing.',
      examTip: 'Global alignment (Needleman-Wunsch) forces both full sequences to line up. Local (Smith-Waterman) finds the best matching region only. Pick by the question.',
      facts: ["Match +1, mismatch -1, gap -2 (example)", "Cost about m x n", "Needleman-Wunsch: global", "Smith-Waterman: local", "BLAST uses k-mer seeds", "Edit distance: kitten to sitting = 3"]
    },
    {
      id: 'bio-logs-scores', title: 'Logs in Bioinformatics: Phred, Log-Odds, Fold Change', tags: ['bio', 'expo'],
      chain: ["Probabilities get tiny", "Take logs to tame them", "Phred: Q = -10 log10(P)", "Log-odds scores add up", "log2 fold change is symmetric"],
      blurb: 'Biologists love logs because tiny probabilities and huge ratios turn into friendly numbers that add instead of multiply.',
      detail: `<strong>Phred quality score</strong> (sequencing): <strong>Q = -10 log10(P_error)</strong>.
• Q10 = 1 error in 10 (90% accurate).
• Q20 = 1 in 100 (99%).
• <strong>Q30 = 1 in 1,000 (99.9%)</strong>, the standard "good" threshold.
• Q40 = 1 in 10,000.
Each +10 means 10 times fewer errors (same as decibels).

<strong>Log-odds scores</strong>: for matching a pattern, the score is log of (observed probability / chance probability). Logs turn a long product of probabilities into a <strong>sum</strong>, so scores for each position just add. BLOSUM62 matrices are log-odds scores in half-bit units.

<strong>Bit scores and E-values in BLAST</strong>:
• Bit score: a normalized log score. Higher = better match.
• <strong>E-value</strong>: how many hits with this score or better you expect by pure chance in a database that size. E = 1e-50 is a super strong match. E = 5 is basically noise. Bigger databases give bigger E for the same score.

<strong>Fold change</strong>: if a gene goes from 100 to 400 reads, that is 4x up, <strong>log2 FC = 2</strong>. If it drops to 25 (4x down), log2 FC = -2. Symmetric around zero, unlike raw ratios (4 vs 0.25). Volcano plots show log2 fold change against -log10 p-value.

<strong>Entropy</strong> of a DNA position: H = -sum p log2 p. A fully conserved position (always A): 0 bits. Completely random (25% each): 2 bits. <strong>Sequence logos</strong> show conservation as information content, so tall letters = important positions.

<strong>Log-scale reading</strong>: gene expression often spans 6 orders of magnitude (1 to a million counts). Plots use log axes or log transforms (log2(count + 1)).

Probability product trick: P = 10^-12 for a random 6-letter repeat motif pair is easier to say as -log10 P = 12.`,
      memory: 'Logs turn multiplication into addition. Phred and dB are the same trick: every +10 means 10 times better.',
      shortcut: 'Phred conversions: Q20 = 1%, Q30 = 0.1%, Q40 = 0.01%. Just move the decimal one place per 10 points.',
      examTip: 'Use log2 for fold change so that doubling and halving sit at +1 and -1. A plain ratio makes decreases look squished toward 0.',
      facts: ["Q = -10 log10(P)", "Q30 = 99.9% accurate", "E-value: expected random hits", "log2 FC: 4x up = +2", "Conserved position: 0 bits entropy", "Random DNA position: 2 bits"]
    }
  ]
},
{
  id: 'cybermath', icon: '🔐', title: 'Math for Cybersecurity',
  subtitle: 'Clock arithmetic, primes and counting bits. The math under every lock icon.',
  concepts: [
    {
      id: 'modular-arithmetic', title: 'Modular Arithmetic', tags: ['cyber', 'num'],
      chain: ["Numbers wrap around", "a mod n = remainder", "Like a clock", "Add and multiply, then wrap", "Basis of ciphers and hashes"],
      blurb: 'Clock math. Once you reach 12 you start over. It sounds silly, and it is the base of almost all modern encryption.',
      detail: `<strong>a mod n</strong> = the remainder when a is divided by n.
• 17 mod 5 = <strong>2</strong>. 100 mod 7 = 2. -1 mod 5 = 4 (wrap around backwards).
• Clock: 10 o'clock + 5 hours = 15, which is 3 o'clock: 15 mod 12 = 3.

We say "a is congruent to b mod n" (written a = b mod n) if they have the same remainder.

<strong>Arithmetic works with wrapping</strong>:
• (a + b) mod n = ((a mod n) + (b mod n)) mod n.
• (a x b) mod n = ((a mod n) x (b mod n)) mod n.
• You can reduce at every step, so numbers never get huge.

Example: 7^2 mod 10 = 49 mod 10 = 9. And 7^4 mod 10 = (7^2 mod 10)^2 mod 10 = 81 mod 10 = 1.

<strong>Powers mod n</strong> (repeated squaring) make 4^100 mod 33 doable in a few steps. Computers do this with numbers hundreds of digits long, in microseconds.

<strong>Caesar cipher</strong>: shift each letter by k with mod 26. A shift of 3 turns A to D, and Z to C (25 + 3 = 28 mod 26 = 2). Easy to break (only 26 keys), but it shows the idea.

<strong>Modular inverse</strong>: the number x such that a x mod n = 1. 3 x 7 = 21 = 1 mod 20, so 7 is the inverse of 3 mod 20. Found with the extended Euclidean algorithm. Needed for RSA.

Everywhere you look:
• <strong>Hash tables</strong>: key mod table-size picks a bucket.
• <strong>Checksums and credit-card numbers</strong> (Luhn algorithm uses mod 10).
• <strong>Time</strong>: days of the week (mod 7), 24-hour clocks.
• Random number generators and <strong>Diffie-Hellman</strong> key exchange use big modular powers.

Why mod makes crypto possible: raising to a power mod a big number is easy. Going backwards (the discrete logarithm) is hard. That asymmetry is the whole game.`,
      memory: 'Mod = what is left over after you take out all the full laps around the clock.',
      shortcut: 'Reduce early and often. To find 3^20 mod 7: 3^2 = 9 = 2, 3^4 = 4, 3^8 = 16 = 2, 3^16 = 4, so 3^20 = 3^16 x 3^4 = 4 x 4 = 16 = 2.',
      examTip: 'Negative numbers: add n until positive. -3 mod 7 = 4. Programming languages disagree about the sign of the result, so check yours.',
      facts: ["a mod n = remainder", "17 mod 5 = 2", "(a + b) mod n splits", "Caesar: shift mod 26", "Inverse: a x = 1 mod n", "Discrete log is hard"]
    },
    {
      id: 'rsa-toy', title: 'Primes and RSA (Toy Version)', tags: ['cyber', 'num'],
      chain: ["Pick two secret primes", "Multiply them: n", "Public key (n, e)", "Private key d", "Factoring n is the hard part"],
      blurb: 'The idea behind HTTPS in one tiny example. Multiplying two primes is easy, un-multiplying a huge product is not. THIS TOY IS NOT SECURE.',
      detail: `<strong>RSA</strong> (Rivest, Shamir, Adleman, 1977) uses the gap between multiplying (easy) and factoring (hard).

<strong>Toy example</strong> (real keys use primes with 300+ digits):
1. Pick primes p = 3 and q = 11. Then <strong>n = 33</strong>.
2. phi = (p - 1)(q - 1) = 2 x 10 = <strong>20</strong>.
3. Pick a public exponent e with no common factor with 20: <strong>e = 7</strong>.
4. Find d with e x d = 1 mod 20: 7 x 3 = 21 = 1 mod 20, so <strong>d = 3</strong>.
• Public key: (n = 33, e = 7). Private key: d = 3.

<strong>Encrypt</strong> message m = 4: c = m^e mod n = 4^7 mod 33 = 16,384 mod 33 = <strong>16</strong>.
<strong>Decrypt</strong>: m = c^d mod n = 16^3 mod 33 = 4,096 mod 33 = <strong>4</strong>.

Why it works: Euler's theorem says m^(e x d) = m mod n when e x d = 1 mod phi.

Why it is secure (for real sizes): to get d, you need phi, which needs p and q, which means <strong>factoring n</strong>. With 2,048-bit n (617 digits), the best known classical attacks would take far longer than the age of the universe.

Why this toy is not: anyone can factor 33 = 3 x 11 in a blink, then rebuild d.

How HTTPS really uses it: RSA (or elliptic curves) is slow, so it is used to agree on a short secret key, and then a fast symmetric cipher like AES encrypts the traffic.

Digital signatures reverse the roles: sign with the private key, anyone verifies with the public key.

Quantum angle: <strong>Shor's algorithm</strong> could factor large numbers quickly on a big quantum computer, which is why standards bodies (NIST) are rolling out post-quantum algorithms. Today's quantum machines are nowhere near that scale.

Never implement your own crypto for real. Use vetted libraries.`,
      memory: 'RSA = a padlock anyone can snap shut (public key) but only you can open (private key). The lock is built on a number nobody can easily split.',
      shortcut: 'To check a toy RSA: e x d should be 1 mod phi. 7 x 3 = 21, and 21 mod 20 = 1. Good. If that fails, nothing downstream will work.',
      examTip: 'Real security comes from the SIZE of the primes. Textbook RSA without padding is also insecure. This is a learning example only.',
      facts: ["n = p x q", "phi = (p-1)(q-1)", "e x d = 1 mod phi", "Encrypt: m^e mod n", "Decrypt: c^d mod n", "Toy only: 33 is trivially factored"]
    },
    {
      id: 'entropy-passwords-birthday', title: 'Entropy, Password Strength and the Birthday Bound', tags: ['cyber', 'expo', 'prob'],
      chain: ["Strength = number of guesses", "Bits = log2(possibilities)", "Random beats clever", "Length beats complexity", "Hash collisions need only 2^(n/2)"],
      blurb: 'How strong is a password, really? Count the possibilities, take log2, and then see why hashes break sooner than you would think.',
      detail: `<strong>Entropy in bits</strong> = log2(number of equally likely possibilities). Each bit doubles the work for an attacker.

<strong>Random passwords</strong>: N symbols, length L: possibilities N^L, so entropy = <strong>L x log2(N)</strong>.
• 8 lowercase letters: 26^8 = 2.1 x 10^11. log2 = 8 x 4.70 = <strong>37.6 bits</strong>.
• 12 chars from 94 printable symbols: 12 x 6.55 = <strong>78.7 bits</strong>.
• 4 random words from a 2,048-word list: 4 x 11 = <strong>44 bits</strong>. 6 words: 66 bits.
• A 20-letter random lowercase password: 94 bits.

<strong>Attack speed</strong>: an offline attacker with fast hardware against a fast hash might try 10^10 guesses per second.
• 37.6 bits (2^37.6 = 2 x 10^11): 20 seconds.
• 78.7 bits (2^78.7 = 5 x 10^23): about 1.6 million years (in the worst case you only need half the space on average).
Slow, salted hashes (bcrypt, scrypt, Argon2) cut the attacker's speed by a factor of millions.

<strong>Human-chosen passwords are far weaker</strong> than the math suggests. "Password1!" looks complex, but sits at the top of attack lists. Real entropy is what the attacker has to search, not the length you see.

<strong>Lessons</strong>: length beats clever substitutions. Random beats memorable. Unique per site beats everything (credential stuffing). Use a password manager and multi-factor authentication.

<strong>Birthday bound for hashes</strong>: a collision (two inputs, same hash) appears after only about <strong>2^(n/2)</strong> tries for an n-bit hash, not 2^n. Same math as 23 people sharing a birthday in 365 days (sqrt(365) is about 19).
• A 128-bit hash: collision in about 2^64 tries (feasible for a large attacker over time). That is why MD5 (128 bit) is considered broken.
• SHA-256: 2^128 collision work. Currently out of reach.

<strong>Bit-length rule</strong>: add 10 bits, multiply the work by about 1,000 (2^10 = 1,024). A 128-bit key has 2^128 = 3.4 x 10^38 possibilities.`,
      memory: 'Every extra bit of entropy doubles the attacker\'s pain. Length adds bits faster than weird symbols do.',
      shortcut: 'Entropy per character: 26 lowercase = 4.7 bits, 62 alphanumeric = 5.95 bits, 94 printable = 6.55 bits. Multiply by length, done.',
      examTip: 'Entropy only counts if the password was chosen at random. A famous quote or "P@ssw0rd" has very few real bits, however long it looks.',
      facts: ["Entropy = L x log2(N)", "8 lowercase: 37.6 bits", "12 printable: 78.7 bits", "4 random words: 44 bits", "Collision: about 2^(n/2)", "+10 bits = about 1000x work"]
    }
  ]
},
{
  id: 'biochemmath', icon: '⚗️', title: 'Math for Biochemistry',
  subtitle: 'Enzyme curves, binding, free energy and gene switches. The equations behind the BioChem course.',
  concepts: [
    {
      id: 'michaelis-menten', title: 'Michaelis-Menten Enzyme Kinetics', tags: ['bio', 'func'],
      chain: ["Enzyme binds substrate", "Speed rises with substrate", "Then saturates", "v = Vmax S / (Km + S)", "Km = half-max concentration"],
      blurb: 'The curve every enzyme follows: more substrate means more speed, until every enzyme is busy and the speed hits a ceiling.',
      detail: `An enzyme has a limited number of active sites. At low substrate concentration [S], more substrate means more collisions, so more speed. At high [S] every enzyme is already working at full tilt.

<strong>Michaelis-Menten equation</strong>: <strong>v = Vmax x [S] / (Km + [S])</strong>
• <strong>Vmax</strong>: the maximum speed (all enzyme busy).
• <strong>Km</strong>: the substrate concentration at which v = Vmax / 2. A low Km means the enzyme grabs substrate efficiently.

Check: set [S] = Km: v = Vmax x Km / (2 Km) = <strong>Vmax / 2</strong>.

Example: Vmax = 100 uM/min, Km = 2 mM.
• [S] = 2 mM: v = 50.
• [S] = 8 mM: v = 100 x 8 / 10 = <strong>80</strong>.
• [S] = 100 mM: v = 100 x 100 / 102 = 98. Nearly saturated.

Two behaviors to remember:
• Low [S] (much less than Km): v is about (Vmax / Km) x [S]. A straight line: first-order.
• High [S] (much more than Km): v is about Vmax. Flat: zero-order.

<strong>Lineweaver-Burk</strong> plot: take reciprocals: <strong>1/v = (Km / Vmax)(1 / [S]) + 1 / Vmax</strong>. A straight line, so you can read Km and Vmax from the intercepts with a ruler. (Modern fits use nonlinear regression, but the line shows the logic.)

<strong>Inhibitors</strong> change the curve:
• Competitive inhibitor: Km looks larger (you need more substrate), Vmax unchanged.
• Non-competitive: Vmax lower, Km unchanged.

This curve is the same shape as <strong>binding saturation</strong>, <strong>Langmuir adsorption</strong> and the Monod growth model for bacteria. Whenever something saturates, expect this equation.

Function shape: it is the rational function from the graphs section, with a horizontal asymptote at Vmax.`,
      memory: 'Km = the "half-full" mark. Vmax = the full-throttle ceiling. The curve approaches the ceiling but never quite arrives.',
      shortcut: 'Quick reading: at [S] = Km you are at 50% of Vmax. At 9 x Km you are at 90%. At 19 x Km you are at 95%.',
      examTip: 'Km is a concentration (in mM or uM), Vmax is a rate. Do not mix their units, and do not confuse Km with how fast the enzyme is.',
      facts: ["v = Vmax [S] / (Km + [S])", "[S] = Km gives v = Vmax/2", "9 x Km: 90% of Vmax", "Lineweaver-Burk: 1/v vs 1/[S]", "Competitive: Km up", "Same shape as binding saturation"]
    },
    {
      id: 'binding-kd-gibbs', title: 'Binding, Kd and Free Energy', tags: ['bio', 'expo'],
      chain: ["Molecules bind and unbind", "Kd = off-rate / on-rate", "Fraction bound = L / (Kd + L)", "dG = -RT ln K", "Each 5.7 kJ/mol = 10x tighter"],
      blurb: 'How tightly does one molecule stick to another? One number (Kd) tells you, and a log formula converts it into energy.',
      detail: `Binding: protein P + ligand L &harr; complex PL.

<strong>Kd (dissociation constant)</strong> = [P][L] / [PL] at equilibrium. Units: concentration. <strong>Smaller Kd = tighter binding.</strong>
• Kd = 1 nM: very tight (like many antibodies, or a repressor on its DNA site).
• Kd = 1 mM: weak.

<strong>Fraction of protein bound</strong>: <strong>theta = [L] / (Kd + [L])</strong> (same saturation shape as Michaelis-Menten).
• [L] = Kd: 50% bound. [L] = 10 Kd: 91%. [L] = 0.1 Kd: 9%.

<strong>Free energy link</strong>: <strong>dG = -RT ln(K_assoc)</strong>, with K_assoc = 1 / Kd. At 25 C, RT = 2.48 kJ/mol; at 37 C, RT = 2.58 kJ/mol.
• K_assoc = 10^3 (Kd = 1 mM): dG = -2.48 x ln(1000) = -2.48 x 6.91 = <strong>-17.1 kJ/mol</strong>.
• Kd = 1 nM (K = 10^9): dG = -2.48 x 20.7 = <strong>-51 kJ/mol</strong>.
• Rule: each factor of 10 in K is worth RT ln 10 = <strong>5.7 kJ/mol</strong> at 25 C. That is about one hydrogen bond's worth.

Why it matters: the equilibrium constant is an exponential in energy: <strong>K = e^(-dG / RT)</strong>. A small energy change gives a big change in binding. Mutating one amino acid that costs 5.7 kJ/mol weakens binding 10x.

<strong>Boltzmann factor</strong>: the probability of a state with extra energy E is proportional to e^(-E / kT). It governs how many molecules have enough energy to react.

Practical numbers: a transcription factor with Kd of 10 nM and 20 molecules in a 1 fL cell (33 nM): it is mostly bound (33 / 43 = 77%). With 3 molecules (5 nM): 5 / 15 = 33%. Small counts and a tight Kd make gene switching sensitive to molecule number.

Tie to physics: this is the same equation used in the thermodynamics section and the Nernst equation.`,
      memory: 'Kd is the concentration at which half the protein is occupied. Low Kd, sticky. High Kd, slippery.',
      shortcut: 'Every 10x change in Kd = 5.7 kJ/mol (at 25 C, 5.9 at 37 C). So 100x = 11.4 kJ/mol, 1000x = 17.1 kJ/mol.',
      examTip: 'Do not confuse Kd (dissociation) with K (association). They are reciprocals, and the sign of dG flips the same way.',
      facts: ["Kd = [P][L]/[PL]", "Fraction bound = L/(Kd + L)", "dG = -RT ln K", "RT = 2.48 kJ/mol at 25 C", "10x in K = 5.7 kJ/mol", "L = 10 Kd: 91% bound"]
    },
    {
      id: 'hill-toggle-dilution', title: 'Hill Curves, Gene Switches and Dilution', tags: ['bio', 'calc'],
      chain: ["Cooperative binding is steeper", "Hill: x^n / (K^n + x^n)", "Mutual repression = toggle", "Steady state: production = loss", "Growth dilutes proteins"],
      blurb: 'The math behind the Acheron toggle switch: why two genes that repress each other can remember, and how cell growth quietly erases proteins.',
      detail: `<strong>Hill function</strong> for cooperative binding: <strong>fraction = x^n / (K^n + x^n)</strong>.
• n = 1: gentle (Michaelis-Menten shape).
• n = 2 or more: a steep, switch-like S-curve. Bigger n, sharper switch.

A repressor makes expression fall as it increases: <strong>rate = alpha / (1 + (R / K)^n)</strong>.

<strong>Rate equation for one protein</strong>: dx/dt = production - loss.
• Loss has two parts: <strong>degradation</strong> (rate d) and <strong>dilution</strong> by cell growth (rate mu).
• Growth: a cell doubling every T minutes has mu = ln(2) / T. Doubling every 30 min: mu = 0.693 / 0.5 h = <strong>1.39 per hour</strong>.
• Total loss = (d + mu) x. For a stable protein (d near 0), dilution alone halves the amount every doubling time.
• <strong>Steady state</strong> (dx/dt = 0): x = production / (d + mu).

<strong>Toggle switch</strong> (two genes, x and y, repress each other), simplified with loss rate 1:
dx/dt = alpha / (1 + y^n) - x, dy/dt = alpha / (1 + x^n) - y.

Take alpha = 10 and n = 2. Look for steady states, where both derivatives are zero:
• <strong>Symmetric</strong>: x = y with x (1 + x^2) = 10. x = 2 works (2 x 5 = 10). But it is <strong>unstable</strong>: a tiny push either way grows.
• <strong>Asymmetric A</strong>: x about 9.9, y = 10 / (1 + 98) = 0.1. Check: x = 10 / (1 + 0.01) = 9.9. It checks out and is stable.
• <strong>Asymmetric B</strong>: y about 9.9, x about 0.1. Also stable.
So there are <strong>three</strong> crossing points: two stable states and one unstable in between. That is <strong>bistability</strong>, and it is memory: the system stays in the state it was pushed into.

With n = 1 you get only one steady state and no memory. <strong>Steepness is required.</strong>

If one side has a much stronger promoter (alpha_x = 10, alpha_y = 1, say), the three crossings can merge into one and the switch becomes monostable, the dead switch from the BioChem course.

Noise: with few molecules, random fluctuation can push the system over the hill between states. That is the flip-rate question the project needs the lab to answer.

Numerical solving: computers integrate these ODEs in small steps (Euler: x_new = x + dt x dx/dt), or use stochastic simulation (Gillespie) when molecule counts are small.`,
      memory: 'Hill steepness n = how switch-like the response is. Two steep mutual repressors = a coin that stays heads or tails. n = 1 = a dimmer, no memory.',
      shortcut: 'To check if a symmetric steady state is unstable, nudge x up a tiny bit: if y falls and that pushes x up even more, it runs away. Positive feedback in disguise.',
      examTip: 'Dilution is not decay but acts like it. In a fast-growing cell, "stable" proteins still vanish with a half-life equal to the doubling time.',
      facts: ["Hill: x^n / (K^n + x^n)", "n >= 2 needed for bistability", "mu = ln 2 / doubling time", "Steady state = production / (d + mu)", "alpha = 10, n = 2: states near (9.9, 0.1) and (0.1, 9.9)", "Mismatched promoters kill bistability"]
    }
  ]
},
{
  id: 'quickref', icon: '⚡', title: 'Quick Reference',
  subtitle: 'Formulas and fast tricks on one page, plus the mistakes that cost the most marks.',
  concepts: [
    {
      id: 'ref-formulas', title: 'Cheat Sheet: Formulas', tags: ['ref'],
      chain: ["Algebra", "Exponents", "Probability and stats", "Trig", "Calculus"],
      blurb: 'The formulas from every section, compressed.',
      detail: `<strong>Algebra</strong>
• Quadratic: x = (-b +/- sqrt(b^2 - 4ac)) / 2a. Vertex x = -b / 2a.
• (a+b)^2 = a^2 + 2ab + b^2. (a+b)(a-b) = a^2 - b^2.
• Slope m = (y2 - y1) / (x2 - x1). Line y = mx + b.
• Perpendicular slopes multiply to -1.

<strong>Exponents and logs</strong>
• a^m a^n = a^(m+n). (a^m)^n = a^(mn). a^0 = 1. a^-n = 1/a^n.
• log(xy) = log x + log y. log(x^n) = n log x. log_b x = ln x / ln b.
• Growth: A = A0 e^(rt). Doubling time = 0.693 / r (rule of 70). Half-life = 0.693 / r.
• pH = -log[H+]. dB = 10 log10(I/I0). Q = -10 log10(P).

<strong>Counting, probability, statistics</strong>
• n! , P(n,k) = n!/(n-k)!, C(n,k) = n!/(k!(n-k)!).
• P(not A) = 1 - P(A). Independent AND: multiply.
• Bayes: P(A|B) = P(B|A) P(A) / P(B).
• Binomial: mean np, SD sqrt(np(1-p)).
• z = (x - mean)/SD. 68-95-99.7. SE = SD / sqrt(n). 95% CI = mean +/- 1.96 SE.

<strong>Trig</strong>
• SOH CAH TOA. sin^2 + cos^2 = 1. Law of cosines c^2 = a^2 + b^2 - 2ab cos C.
• 2 pi rad = 360 degrees. Period = 2 pi / B. RMS = peak / sqrt(2).

<strong>Linear algebra</strong>
• Dot: a.b = |a||b|cos(theta). 2x2 det = ad - bc. Inverse = (1/det)[[d,-b],[-c,a]].
• A v = lambda v. Sum of eigenvalues = trace.

<strong>Calculus</strong>
• d/dx x^n = n x^(n-1). d/dx e^x = e^x. d/dx sin x = cos x.
• Integral of x^n = x^(n+1)/(n+1). FTC: F(b) - F(a).
• Max/min: f' = 0.

<strong>Applied</strong>
• Enzyme: v = Vmax S / (Km + S). Binding: theta = L / (Kd + L). dG = -RT ln K.
• Entropy bits = L log2(N). Collision bound 2^(n/2).
• Expected matches of a k-mer: G / 4^k.`,
      memory: 'Keep this tab handy while practicing. Nobody memorizes everything, people memorize WHERE it is.',
      shortcut: 'Powers of 2: 2^10 = 1,024 (1k), 2^20 = 1M, 2^30 = 1G. Log10(2) = 0.301. ln 2 = 0.693. Those four numbers rescue many mental calculations.',
      examTip: 'Units and signs first. After any formula, ask: "is this answer the right size and sign?"',
      facts: ["x = (-b +/- sqrt(b^2-4ac))/2a", "Bayes: P(B|A)P(A)/P(B)", "SE = SD / sqrt(n)", "sin^2 + cos^2 = 1", "d/dx x^n = n x^(n-1)", "dG = -RT ln K"]
    },
    {
      id: 'ref-mistakes-mental', title: 'Mental Math Tricks and Top Mistakes', tags: ['ref'],
      chain: ["Estimate first", "Use shortcuts", "Check the units", "Check the sign", "Avoid the classic slips"],
      blurb: 'The fast tricks and the traps, in one place. Spot-check every answer in 10 seconds.',
      detail: `<strong>Mental math shortcuts</strong>
• <strong>x 5</strong>: multiply by 10, halve. 36 x 5 = 360 / 2 = 180.
• <strong>x 9</strong>: x 10 then subtract the number. 47 x 9 = 470 - 47 = 423.
• <strong>x 11</strong>: add the digits in the middle. 34 x 11 = 3(3+4)4 = 374.
• <strong>Squares ending in 5</strong>: n5^2 = n(n+1) then 25. 35^2 = 3 x 4 = 12, then 25: 1,225.
• <strong>Near 100</strong>: 98 x 97 = (100-2)(100-3) = 10,000 - 500 + 6 = 9,506.
• <strong>Percent</strong>: 10% = shift decimal. 15% = 10% + half of it. 1% of x = x / 100.
• <strong>Divisible by</strong>: 3 or 9 by digit sum, 4 by last two digits, 5 by last digit.
• <strong>Rule of 72/70</strong> for doubling time. <strong>2^10 = 1,000</strong> for bits and bytes.
• <strong>Estimating</strong>: round to 1 significant figure, then adjust. 4,873 x 0.52 is about 5,000 x 0.5 = 2,500.

<strong>Top 10 mistakes</strong>
1. (a + b)^2 = a^2 + b^2 (forgot 2ab).
2. Not flipping an inequality after multiplying by a negative.
3. Distributing a minus sign wrongly: -(x - 3) = -x + 3.
4. Adding fractions by adding tops and bottoms.
5. log(x + y) = log x + log y. (No!)
6. Degrees vs radians on the calculator.
7. Treating -3^2 as (-3)^2.
8. Dividing by zero or taking the log of zero or a negative.
9. Forgetting "+ C", or the chain rule, in calculus.
10. Reporting 12 digits when your data has 2. Overprecision is a lie.

<strong>Sanity checks</strong>: is the size reasonable? Is the sign right? Do the units match? Does a special case (like 0 or 1) behave? If an answer says a human walks 500 m/s, stop and look again.

<strong>Study tips</strong>: do problems by hand, then check. Explain it aloud like gossip. Review mistakes more than successes. Use the Today quiz daily, mark what you really learned, and return to the Connections map to see how topics link.`,
      memory: 'Estimate first, calculate second, sanity-check third. The estimate catches slips the calculator cannot.',
      shortcut: '2-digit squares: (a + b)^2 split as tens and ones. 63^2 = 60^2 + 2(60)(3) + 9 = 3,600 + 360 + 9 = 3,969.',
      examTip: 'If an answer feels wrong, it usually is. Trust that feeling, then find the slip: sign, unit, or a dropped term.',
      facts: ["Squares ending in 5: n(n+1) then 25", "x 9: x 10 minus the number", "x 11: add neighbors", "Estimate with 1 sig fig", "Check size, sign, units", "Explain aloud to learn"]
    }
  ]
}
];

const ALL_CONCEPTS = SECTIONS.flatMap(s => s.concepts);
