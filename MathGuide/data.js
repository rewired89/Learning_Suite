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
      blurb: 'Okay, so numbers are a big messy family, and every new cousin showed up because the old relatives could not answer a question. Awkward family reunion, but make it math.',
      detail: `Okay, so numbers did not show up all at once. Each family crashed the party because the previous crowd could not handle a problem. Here is the guest list.
• <strong>Natural numbers</strong>: 1, 2, 3... The OG crew. Invented for counting sheep, and honestly that is all they wanted.
• <strong>Integers</strong>: ...-2, -1, 0, 1, 2... Arrived the moment somebody asked "what is 3 minus 5?" Answer: debt. Your wallet was crying and math had to say something.
• <strong>Rational numbers</strong>: anything that can be written as a fraction a/b. 1/2, -7/3, 0.75. The decimals are well behaved: they either stop or repeat forever (1/3 = 0.333...). Predictable. Boring. Reliable.
• <strong>Irrational numbers</strong>: the drama queens. They refuse to be a fraction. Their decimals go on forever with zero repeating pattern. <strong>sqrt(2) = 1.41421356...</strong>, <strong>pi = 3.14159...</strong>, <strong>e = 2.71828...</strong>.
• <strong>Real numbers</strong>: the whole party at once, every single point on the number line.
• Beyond the party: <strong>complex numbers</strong> (a + bi, where i squared is -1). The mysterious VIPs. You need them for waves, circuits and quantum stuff, so they matter more than their weird name suggests.

Plot twist: the Greeks supposedly freaked out when they proved sqrt(2) is irrational. The tea says the Pythagoreans did NOT take it well. A number that breaks your worldview? Rude.

Divisibility rules (free speed, no calculator, pure flex):
• By 3: the digits add up to a multiple of 3 (417: 4+1+7 = 12, yes, spill).
• By 9: the digits add up to a multiple of 9.
• By 4: the last two digits are divisible by 4.
• By 11: alternate the digits' signs and add (918,082: 9-1+8-0+8-2 = 22, yes, it checks out).`,
      memory: 'N for Natural (counting), Z for "Zahlen" (integers, German), Q for Quotient (fractions), R for Real. Each family swallows the one before it, like a gossip circle that keeps getting bigger.',
      shortcut: 'Digit-sum trick, the cheapest gossip in math: a number is divisible by 3 (or 9) exactly when its digits add to a multiple of 3 (or 9). Check 5,274: 5+2+7+4 = 18, so divisible by 9. Done, no calculator needed.',
      examTip: 'Plot twist that always shows up: 0.999... repeating is EXACTLY 1, not "almost". Receipts: let x = 0.999..., then 10x = 9.999..., subtract and you get 9x = 9, so x = 1. Case closed.',
      facts: ["sqrt(2) is irrational", "pi about 3.14159", "e about 2.71828", "i^2 = -1", "Rationals: stop or repeat", "0.999... = 1"]
    },
    {
      id: 'order-of-operations', title: 'Order of Operations', tags: ['num'],
      chain: ["Parentheses first", "Then exponents", "Then multiply and divide", "Then add and subtract", "Left to right on ties"],
      blurb: 'Okay, so math has a pecking order, and it is strict. Ignore it and 6 + 2 x 3 turns into a bar fight with two different answers.',
      detail: `Okay, so here is the VIP line at the club. It is called <strong>PEMDAS</strong> (or BODMAS if you are British, same gossip, different accent):
1. <strong>P</strong>arentheses (brackets). Bouncers. They go first, always.
2. <strong>E</strong>xponents. The muscle.
3. <strong>M</strong>ultiplication and <strong>D</strong>ivision, left to right (same level, same rank, no cutting).
4. <strong>A</strong>ddition and <strong>S</strong>ubtraction, left to right (same level, same story).

Test yourself, the tea is hot:
• 6 + 2 x 3: multiply first, so 6 + 6 = <strong>12</strong>, not 24. Multiplication outranks addition. Sorry, addition.
• (6 + 2) x 3 = 8 x 3 = 24. Parentheses win. The bouncer said so.
• 12 / 3 x 2: left to right, so 4 x 2 = <strong>8</strong>, not 2. Tied rank means you read like a book.
• -3^2 = -(3^2) = <strong>-9</strong>. But (-3)^2 = <strong>9</strong>. One little bracket flips the whole drama.
• 2 + 3^2 x 2 = 2 + 9 x 2 = 2 + 18 = 20.

Why do exponents beat multiplication? Because they ARE repeated multiplication. They are multiplication on steroids, so they get to go first.

Calculator and code gossip: lots of programming languages follow the same pecking order, but not all of them. When in doubt, add parentheses. Clear beats clever, every single time.

Plot twist: fraction bars secretly count as brackets. (3 + 5) / (2 + 2) means the WHOLE top divided by the WHOLE bottom.`,
      memory: 'Please Excuse My Dear Aunt Sally. But gossip alert: Multiplication and Division share a rank. So do Addition and Subtraction. They are besties, not rivals, so do not treat M before D, or A before S, as a rule.',
      shortcut: 'When unsure, add brackets until nobody on earth could misread it. In code and spreadsheets this saves hours of "why is my answer weird?"',
      examTip: 'The classic trap that eats points: -x^2 is the NEGATIVE of x squared, not (-x) squared. Always spy on where the minus sign is sitting.',
      facts: ["PEMDAS / BODMAS", "6 + 2 x 3 = 12", "12 / 3 x 2 = 8", "-3^2 = -9", "(-3)^2 = 9", "Same rank: left to right"]
    },
    {
      id: 'fractions-percent', title: 'Fractions, Decimals and Percent', tags: ['num'],
      chain: ["Fraction = part / whole", "Decimal = divide it out", "Percent = out of 100", "Convert freely", "Percent change uses the starting value"],
      blurb: 'Okay, so fractions, decimals and percent are the same person in three outfits. Learn to spot them in disguise and half of daily math gets easy.',
      detail: `Okay, so here is the secret identity reveal. A <strong>fraction</strong> is part / whole. A <strong>decimal</strong> is that same division, already done. A <strong>percent</strong> is that same thing per hundred. Same celebrity, three red-carpet looks.

Must-know matches (memorize these, they show up everywhere):
• 1/2 = 0.5 = 50%
• 1/4 = 0.25 = 25%
• 1/5 = 0.2 = 20%
• 1/8 = 0.125 = 12.5%
• 1/3 = 0.333... = 33.3%
• 3/4 = 0.75 = 75%

Operations, how they actually behave:
• Add fractions: they need a common denominator first, they cannot hang out otherwise. 1/2 + 1/3 = 3/6 + 2/6 = <strong>5/6</strong>.
• Multiply: easy, straight across. 2/3 x 3/4 = 6/12 = <strong>1/2</strong>.
• Divide: flip the second one and multiply. (1/2) / (1/4) = 1/2 x 4 = <strong>2</strong>. Yes, you flip it. Do not ask, just flip.

<strong>Percent change</strong> = (new - old) / old x 100.
• Price goes from 80 to 100: (20 / 80) x 100 = <strong>25% up</strong>.
• Then it drops back from 100 to 80: (20 / 100) = <strong>20% down</strong>. Plot twist: not symmetric! The base changed each time, and percent only cares about where you STARTED.

Percentage <em>points</em> are not percent. Going from 10% to 12% is +2 percentage points but a 20% relative increase. News headlines LOVE to blur that. Do not fall for it.

Successive percentages multiply, they do not add: +10% then -10% = 1.1 x 0.9 = 0.99, so you end 1% lower. You went up and down and still lost. Rude.`,
      memory: 'Percent literally means "per cent", per hundred. 7% of 200 is 7 per hundred, and there are two hundreds in there, so 14.',
      shortcut: 'Tip gossip: 10% = just slide the decimal one place. 5% = half of that. 15% tip = 10% + 5%. On a bill of 64: 6.40 + 3.20 = 9.60. Look like a genius at dinner.',
      examTip: 'Always ask percent of WHAT. A 50% loss needs a 100% gain to recover. (100 drops to 50, then 50 has to climb back to 100, which is +100%.) Brutal, but true.',
      facts: ["1/8 = 12.5%", "1/3 = 33.3%", "Divide fractions: flip and multiply", "Percent change = (new - old) / old", "+10% then -10% = -1%", "Percentage points differ from percent"]
    },
    {
      id: 'primes-gcd-lcm', title: 'Primes, GCD and LCM', tags: ['num', 'cyber'],
      chain: ["Primes: only 1 and itself", "Every number = primes multiplied", "GCD = biggest shared factor", "LCM = smallest shared multiple", "Euclid finds GCD fast"],
      blurb: 'Okay, so primes are the atoms of numbers. Everything is built from them, and a LOT of internet security depends on how painful it is to un-build a huge one.',
      detail: `Okay, so a <strong>prime</strong> is a loner with exactly two factors: 1 and itself. 2, 3, 5, 7, 11, 13... Fun gossip: 2 is the only even prime (the rebel), and 1 is NOT prime (it got cut from the list).

The <strong>fundamental theorem of arithmetic</strong> sounds scary, but it is just this: every whole number above 1 breaks into primes in exactly one way. Like a fingerprint.
• 84 = 2 x 2 x 3 x 7 = 2^2 x 3 x 7.

Now the two matchmakers, <strong>GCD</strong> (greatest common divisor) and <strong>LCM</strong> (least common multiple):
• 48 = 2^4 x 3. 18 = 2 x 3^2.
• GCD, the biggest thing they share: take the smaller power of each shared prime: 2 x 3 = <strong>6</strong>.
• LCM, the first time they line up again: take the larger power of every prime: 2^4 x 3^2 = <strong>144</strong>.
• Handy link, the tea: <strong>GCD x LCM = a x b</strong> (6 x 144 = 864 = 48 x 18). Know one and the other is one division away.

<strong>Euclid's algorithm</strong> (300 BC and still used in crypto, talk about staying power): gcd(a, b) = gcd(b, a mod b).
• gcd(48, 18): 48 mod 18 = 12. gcd(18, 12): 18 mod 12 = 6. gcd(12, 6): 12 mod 6 = 0. Answer: <strong>6</strong>.
• Plot twist: no factoring needed, so it stays fast even for 600-digit numbers. Meanwhile factoring those same giants is a nightmare. That gap is the whole point.

Where this gossip pays off: simplifying fractions (divide top and bottom by the GCD), scheduling (buses every 12 and 18 minutes meet again in LCM = 36 minutes), and RSA encryption (see the Cybersecurity math section).

Primes get sparse as you go: about 168 below 1,000 and about 78,000 below a million. But they never run out. There are infinitely many, and Euclid proved it.`,
      memory: 'Primes are the atoms, composites are the molecules. GCD = the gossip two molecules share. LCM = the smallest thing both can build up to.',
      shortcut: 'To test if n is prime, only try dividing by primes up to sqrt(n). For 97, sqrt is about 9.8, so try 2, 3, 5, 7. Nobody divides it, so 97 is prime. Interrogation over.',
      examTip: 'GCD x LCM = a x b. Know one, and the other is one division away. Free points.',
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
      blurb: 'Okay, so an equation is a balance scale with trust issues. Whatever you do to one side, you MUST do to the other, and the mystery number spills.',
      detail: `Okay, so a <strong>variable</strong> is a letter pretending to be a number nobody has outed yet. An <strong>equation</strong> says two things are equal. Your job: keep the scale balanced and peel layers off x until it confesses.

Example: 3x + 5 = 20
1. Subtract 5 from both sides: 3x = 15.
2. Divide both sides by 3: <strong>x = 5</strong>. Confession obtained.
3. Check: 3(5) + 5 = 20. The story holds up.

Order to undo things: reverse of PEMDAS. Peel off the additions and subtractions first, then the multiplications and divisions. Outer layers first.

Variables on both sides, two-faced x: 5x - 4 = 2x + 11.
• Herd the x terms together: 5x - 2x = 11 + 4 so 3x = 15, <strong>x = 5</strong>.

Fractions are annoying, so evict them: multiply every term by the common denominator. (x / 2) + (x / 3) = 10: multiply all by 6, 3x + 2x = 60, x = <strong>12</strong>.

Three possible endings:
• One solution (the normal tea).
• No solution: 2x + 1 = 2x + 5 reduces to 1 = 5. Impossible. The story is a lie.
• Infinitely many: 2x + 1 = 2x + 1 reduces to 1 = 1. Always true, everyone is telling the truth.

Word problems are just gossip in disguise: "A taxi charges 3 plus 2 per km. A ride cost 17. How far?" 3 + 2d = 17, so d = 7 km.`,
      memory: 'Balance scale rule: touch one side, touch the other. Then undo in reverse order, like taking off your clothes in the opposite order you put them on.',
      shortcut: 'Plug-in check beats re-solving. Put your answer back into the ORIGINAL equation. If both sides match, you are done in five seconds. Receipts or it did not happen.',
      examTip: 'Distribute minus signs carefully: -(x - 3) = -x + 3, not -x - 3. This one tiny slip causes most wrong answers. The minus sign is sneaky.',
      facts: ["Do the same to both sides", "3x + 5 = 20 gives x = 5", "Clear fractions with the LCD", "No solution: contradiction", "Infinite solutions: identity", "Always check your answer"]
    },
    {
      id: 'inequalities', title: 'Inequalities', tags: ['alg'],
      chain: ["Greater or less, not equal", "Solve like an equation", "Flip the sign if you multiply by a negative", "Answers are ranges", "Show on a number line"],
      blurb: 'Okay, so inequalities are equations that stopped being exact and started giving you a whole range. One sneaky rule: multiply by a negative and the arrow flips.',
      detail: `Meet the cast: <strong>&lt;</strong> less than, <strong>&gt;</strong> greater than, <strong>&le;</strong> at most, <strong>&ge;</strong> at least.

You solve these like an equation with ONE big exception, and here is the juicy part:
<strong>If you multiply or divide both sides by a negative number, flip the inequality.</strong>

Example: -2x + 3 &lt; 11
• Subtract 3: -2x &lt; 8
• Divide by -2 and FLIP: <strong>x &gt; -4</strong>.
• Check with x = 0: -2(0) + 3 = 3 &lt; 11. True. Story checks out.

Why the flip? 3 &lt; 5 is true. Multiply by -1 and you get -3 and -5. Now -3 is the bigger one, so it becomes -3 &gt; -5. Negatives mirror the number line, and the rivals swap places.

Answers come as ranges: x &gt; -4 means "every number to the right of -4". Open circle for &lt; or &gt; (the number is not invited), filled circle for &le; or &ge; (it is on the list).

Compound inequalities, a two-sided sandwich: -1 &lt; 2x + 3 &le; 9 means subtract 3 across, then divide by 2: <strong>-2 &lt; x &le; 3</strong>.

Absolute value is just distance from zero: |x| &lt; 3 means -3 &lt; x &lt; 3 (within 3 of zero, stays close). |x| &gt; 3 means x &lt; -3 or x &gt; 3 (farther than 3, keeps its distance).

Real life is full of these: "at least 60% to pass", "no more than 4 g", "speed under 50". Safe ranges in engineering and medicine are all inequalities.`,
      memory: 'The flip rule: multiplying by a negative mirrors the number line, so the "bigger" side swaps places with the "smaller". Total role reversal.',
      shortcut: 'Test one number from each region on the number line. If it makes the original inequality true, the whole region works. One witness is enough.',
      examTip: 'Do NOT flip when you add or subtract a negative. Only when you multiply or divide by one. Everybody mixes this up, so do not be everybody.',
      facts: ["Flip when multiplying by a negative", "-2x + 3 < 11 gives x > -4", "|x| < 3 means -3 < x < 3", "Open circle for strict", "Filled circle for or-equal", "Test a point to check"]
    },
    {
      id: 'quadratics-factoring', title: 'Factoring and the Quadratic Formula', tags: ['alg', 'poly'],
      chain: ["Quadratic: ax^2 + bx + c = 0", "Try to factor", "Or use the formula", "Discriminant picks the count", "Roots are where it crosses zero"],
      blurb: 'Okay, so quadratics are the equations behind throws, arcs and bridges. Two tools: factoring when the numbers are nice, the formula when they are being difficult.',
      detail: `A <strong>quadratic</strong> is any equation with an x squared in it: <strong>ax^2 + bx + c = 0</strong>. Its graph is a parabola, a U-shaped drama arc.

<strong>Factoring</strong>: find two numbers that <strong>multiply to c</strong> and <strong>add to b</strong>. Matchmaking, basically.
• x^2 - 5x + 6 = 0. Numbers: -2 and -3 (product 6, sum -5). Perfect couple.
• (x - 2)(x - 3) = 0, so <strong>x = 2 or x = 3</strong>.
• Zero-product rule: if A x B = 0, then A = 0 or B = 0. One of them has to be zero, there is no other way to get zero.

<strong>The quadratic formula</strong> is the guaranteed backup plan. It always works:
<strong>x = (-b +/- sqrt(b^2 - 4ac)) / (2a)</strong>

Example: 2x^2 + 3x - 2 = 0 (a = 2, b = 3, c = -2).
• Discriminant: 9 - 4(2)(-2) = 25.
• x = (-3 +/- 5) / 4, so <strong>x = 0.5 or x = -2</strong>.

The <strong>discriminant D = b^2 - 4ac</strong> is the spoiler. It tells you the ending before you finish:
• D &gt; 0: two real solutions.
• D = 0: one repeated solution (the parabola just kisses the axis).
• D &lt; 0: no real solutions (two complex ones, the VIPs from the number types).

<strong>Completing the square</strong>: x^2 + 6x = 7 becomes (x + 3)^2 = 16, so x = -3 +/- 4. Plot twist: this is how the formula was born. The formula is just this trick done once, for everyone.

Real use: a ball thrown up at 20 m/s: height h = 20t - 4.9t^2. When does it land? Set h = 0: t(20 - 4.9t) = 0, so t = 0 (the launch) or t = <strong>4.08 s</strong> (the landing).`,
      memory: 'Sing it, because every algebra student does: "x equals negative b, plus or minus the square root of b squared minus 4ac, all over 2a". It is the most famous earworm in math.',
      shortcut: 'Sum and product trick, the insider gossip: the two roots add to -b/a and multiply to c/a. For x^2 - 5x + 6: sum 5, product 6, roots 2 and 3. Instant check.',
      examTip: 'Move everything to one side so the other side is exactly 0 BEFORE factoring or using the formula. No zero, no party.',
      facts: ["x = (-b +/- sqrt(b^2 - 4ac)) / 2a", "D = b^2 - 4ac", "D < 0: no real roots", "Roots sum to -b/a", "Roots multiply to c/a", "Zero-product rule"]
    },
    {
      id: 'ratios-variation', title: 'Ratios, Proportions and Variation', tags: ['alg'],
      chain: ["Ratio compares two amounts", "Proportion: two ratios equal", "Cross-multiply", "Direct: both grow together", "Inverse: one up, one down"],
      blurb: 'Okay, so if 3 apples cost 2 dollars, what do 12 cost? Proportions are the everyday algebra quietly running your recipes, maps and medicine doses.',
      detail: `A <strong>ratio</strong> compares two quantities: 3 : 2. A <strong>proportion</strong> says two ratios are the same relationship in different sizes: 3/2 = 12/x.

Solve by <strong>cross-multiplying</strong> (draw an X, multiply the diagonals): 3x = 24, so <strong>x = 8</strong>.

<strong>Direct variation</strong>: y = k x. The two are best friends: double x, double y.
• Distance = speed x time at a fixed speed. 60 km/h: 2 h gives 120 km, 4 h gives 240 km.

<strong>Inverse variation</strong>: y = k / x. The two are rivals on a seesaw: double x, halve y.
• Time = distance / speed. Double the speed, half the time.

Unit rates: 450 g for 3 dollars is 150 g per dollar. Compare shops by unit rate, not by the flashy sticker price. Stores are counting on you not to.

Scale factors: a map at 1 : 50,000 means 1 cm is 50,000 cm = 500 m. So 3.4 cm on the map is 1.7 km.

Scaling surprises (grown-up gossip, this one is wild):
• Double every side of a shape: area x4, volume x8.
• That is why big animals need thick legs (weight grows as volume, strength as area), and why cells stay tiny. Bigger is not just "more", it is a whole different problem.

Medicine example: dose 5 mg per kg. A 60 kg adult: 300 mg. A 15 kg child: 75 mg.

Chemistry and bioinformatics use the same trick all day: concentration = amount / volume.`,
      memory: 'Direct = both ride the elevator together. Inverse = a seesaw, one goes up while the other goes down.',
      shortcut: 'Unit rate first. Find the "per one", then multiply. 3 for 2 dollars is 0.67 each, so 12 cost 8.',
      examTip: 'Area scales with the SQUARE of length, volume with the CUBE. Doubling a cube\'s side makes it 8 times heavier, not 2. The exam loves this plot twist.',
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
      blurb: 'Okay, so a function is a vending machine with one strict rule: press one button, get one snack. Never two different snacks for the same button.',
      detail: `Okay, so a <strong>function</strong> takes an input and spits out exactly <strong>one</strong> output. Loyal, predictable, no double-dealing. Notation: <strong>f(x) = 2x + 1</strong>. Read it "f of x".

• f(3) = 2(3) + 1 = <strong>7</strong>.
• f(-1) = -1.
• f(a + 1) = 2(a + 1) + 1 = 2a + 3.

<strong>Domain</strong>: the inputs the machine accepts. <strong>Range</strong>: the outputs it can produce.
• f(x) = 1/x: domain is all x except 0 (division by zero is forbidden, the machine explodes).
• f(x) = sqrt(x): domain x &ge; 0 (no real square roots of negatives, the machine refuses).
• f(x) = x^2: range is y &ge; 0 (squares are never negative, they only come out happy).

<strong>Vertical line test</strong>, the lie detector: on a graph, if any vertical line hits it twice, it is not a function (one input, two outputs, caught cheating). A circle fails. A parabola opening up passes.

<strong>Composition</strong>: plug one machine into the next, like a snack going through a second vending machine. If f(x) = 2x and g(x) = x + 3, then f(g(x)) = 2(x + 3) = <strong>2x + 6</strong>. Order matters: g(f(x)) = 2x + 3. Different order, different tea.

Functions are everywhere:
• Temperature as a function of time.
• Reaction speed as a function of concentration.
• A BCI classifier is a function from features to a label.
• A hash is a function from any file to a fixed-size fingerprint.`,
      memory: 'Function = vending machine. One button, one snack. Domain = the buttons that exist. Range = the snacks that can come out.',
      shortcut: 'To find the domain, hunt for the two troublemakers: dividing by zero and square roots of negatives. Everything else is allowed in.',
      examTip: 'f(x) is NOT "f times x". It means "the output of f when the input is x". Do not let the parentheses fool you.',
      facts: ["f(3) = 7 for f(x) = 2x + 1", "Domain of 1/x: not 0", "Domain of sqrt(x): x >= 0", "Vertical line test", "f(g(x)) is not g(f(x))", "Hash = function to a fingerprint"]
    },
    {
      id: 'linear-functions', title: 'Lines: Slope and Intercept', tags: ['func'],
      chain: ["Straight line = constant change", "Slope = rise / run", "y = mx + b", "b is where it crosses y", "Parallel: same slope"],
      blurb: 'Okay, so the line is the simplest function with the biggest payoff. Slope just means "how steep", and it pops up everywhere from speed to calibration curves.',
      detail: `Okay, so a line is the most chill function out there: constant rate of change, zero surprises. <strong>y = m x + b</strong>
• <strong>m</strong> = slope = rise / run = (y2 - y1) / (x2 - x1). How steep the hill is.
• <strong>b</strong> = y-intercept (where it crosses the y-axis, x = 0). Where the story starts.

Example: points (1, 3) and (3, 7).
• Slope = (7 - 3) / (3 - 1) = <strong>2</strong>.
• y = 2x + b. Plug in (1, 3): 3 = 2 + b, so b = 1. <strong>y = 2x + 1</strong>.

Reading slope like a mood ring:
• Positive: goes uphill. Negative: downhill. Zero: flat, no drama. Vertical: undefined, the math equivalent of "no comment".
• Units: if x is hours and y is km, slope is km per hour, i.e. speed.

Relationships between lines:
• <strong>Parallel</strong> lines: equal slopes. Same energy, never meet.
• <strong>Perpendicular</strong> lines: slopes multiply to -1 (2 and -1/2). Total opposites that cross at a perfect right angle.

Other outfits for the same line: point-slope form y - y1 = m(x - x1), and standard form Ax + By = C.

Where lines show up in real life:
• Taxi fare: 3 + 2d (3 is b, the flat fee; 2 per km is m).
• <strong>Calibration</strong>: a sensor reads 0.5 V at 0 units and 2.5 V at 100 units. m = 0.02 V per unit. Any lab instrument is secretly a line.
• Ohm's law V = I R is a line through the origin with slope R.
• Linear regression fits the best line to messy data (see Statistics).`,
      memory: 'Slope = "m for mountain". How steep is the mountain? b = where you start on the y-axis, the base camp.',
      shortcut: 'Slope from a graph: pick two clean grid points, count rise over run. From two points, subtract y over subtract x, same order on both.',
      examTip: 'Keep the order consistent: (y2 - y1) over (x2 - x1). Swap one but not the other and the sign flips. Instant wrong answer, instant regret.',
      facts: ["y = mx + b", "Slope = rise / run", "Parallel: equal slopes", "Perpendicular: m1 x m2 = -1", "Slope has units", "Calibration curves are lines"]
    },
    {
      id: 'transformations-inverse', title: 'Transformations and Inverses', tags: ['func'],
      chain: ["Start with a basic graph", "Shift it", "Stretch or flip it", "Undo it with an inverse", "Inverse mirrors across y = x"],
      blurb: 'Okay, so learn one graph, then give it a makeover. Shifts, stretches and flips let you draw a hundred functions from just five.',
      detail: `Okay, so you start with a parent function like f(x) = x^2, the plain celebrity. Then the stylists show up. Changes:

Changes OUTSIDE the function move things up and down (the obvious direction, no tricks):
• f(x) + 3: shift up 3.
• -f(x): flip upside down (over the x-axis).
• 2 f(x): stretch vertically by 2.

Changes INSIDE move things sideways, and plot twist, it is backwards from what you expect:
• f(x - 2): shift <strong>right</strong> 2. Yes, right. Minus means right. Rude.
• f(x + 2): shift left 2.
• f(-x): flip over the y-axis.
• f(2x): squeeze horizontally by 2.

Example: y = (x - 2)^2 + 3 is the parabola x^2 moved <strong>right 2, up 3</strong>. Its tip (the vertex) is now at (2, 3).

<strong>Inverse function</strong> f^-1 is the undo button: f^-1(f(x)) = x.
• f(x) = 2x + 1. Swap x and y: x = 2y + 1, solve: <strong>y = (x - 1) / 2</strong>.
• The graph of an inverse is the original reflected across the line y = x, like a mirror down the diagonal.
• Only one-to-one functions (the ones that pass the horizontal line test) have inverses. No double-dealers allowed.

Famous inverse pairs, the exes who cancel each other out: squaring and square root, e^x and ln x, sin and arcsin.

Everyday: converting Celsius to Fahrenheit is f(C) = 1.8C + 32. Its inverse is C = (F - 32) / 1.8.`,
      memory: 'Inside = sideways and backwards ("x - 2" goes RIGHT). Outside = vertical and as expected. Inverse = rewind button.',
      shortcut: 'To find an inverse quickly: swap x and y, then solve for y. Check by running a number through both machines and seeing if you get back home.',
      examTip: 'The "inside is backwards" rule trips everyone. y = (x - 2)^2 moves RIGHT, because x has to be bigger to get the same inside value. The gossip is in the logic.',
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
      blurb: 'Okay, so you have two mysteries and two witnesses. Each witness alone is useless and mumbles half a story. Put them in the same room and suddenly the whole truth spills out.',
      detail: `Okay, so here is the setup. Two letters are secretly unknown, and one equation is not enough gossip to crack them. You need two equations. Two unknowns, two tips. That is the deal.

Example: x + y = 10 and x - y = 2.

<strong>Elimination</strong> is the "make one suspect vanish" move. Add the equations. The y terms cancel like exes who blocked each other: 2x = 12, so <strong>x = 6</strong>. Then y = 10 - 6 = <strong>4</strong>. Case closed.

<strong>Substitution</strong> is the "go behind their back" move. Solve one equation for a letter, then plug it into the other.
• From x - y = 2: x = y + 2.
• Into x + y = 10: (y + 2) + y = 10 so y = 4, x = 6.

<strong>Graphically</strong>: each equation is a line, and each line is one person's story. The solution is the exact spot where the stories cross, the point (6, 4).

Plot twist, because the lines can behave three ways:
• Lines cross once: one solution. The stories agree on exactly one thing.
• Parallel lines: <strong>no solution</strong>. They never meet, total feud.
• Same line: <strong>infinitely many</strong>. Both witnesses are telling the exact same story, so every point works.

Word problem, the tea: "Adults cost 12, kids cost 7. 10 tickets cost 90 total. How many adults?" a + k = 10 and 12a + 7k = 90. From the first, k = 10 - a. Then 12a + 70 - 7a = 90, 5a = 20, <strong>a = 4 adults</strong>, 6 kids.

Beyond 2 equations: 3 unknowns need 3 equations, and so on. The crowd just gets bigger. Big systems get handed to matrices (Matrices & Vectors section, the next neighbor over), which is what computers do for everything from circuits to weather.

Real example: Kirchhoff's laws in a circuit give a system of equations for the unknown currents. Electrons are gossiping too.`,
      memory: 'Two clues, two unknowns. Either make one letter ghost the party by adding (elimination), or smuggle one into the other equation (substitution).',
      shortcut: 'Spot the free cancel. Same letter with opposite coefficients (+y and -y)? Add and watch it vanish. Same coefficients? Subtract. Free drama removal saves you steps.',
      examTip: 'Find BOTH unknowns, then plug both into BOTH original equations to check. Examiners love people who found x and forgot y existed.',
      facts: ["Elimination: add or subtract", "Substitution: solve and plug", "Cross once: one solution", "Parallel: none", "Same line: infinite", "n unknowns need n equations"]
    },
    {
      id: 'polynomial-arithmetic', title: 'Polynomial Arithmetic', tags: ['poly'],
      chain: ["Terms like 3x^2", "Degree = biggest power", "Add like terms", "Multiply every term by every term", "Special patterns save time"],
      blurb: 'Okay, so polynomials are the Lego bricks of algebra, piles of x wearing different powers. The whole skill is multiplying them out without ghosting a term.',
      detail: `Okay, so a <strong>polynomial</strong> is a sum of terms like a x^n, where n is a whole number: 3x^2 - 5x + 7. Think of it as a squad where each member wears a different power. The <strong>degree</strong> is the highest power in the squad (here 2). The one with the biggest power runs the group chat.

<strong>Adding</strong>: combine like terms, meaning same letter, same power. Only twins can merge. (3x^2 + 2x) + (x^2 - 5x) = <strong>4x^2 - 3x</strong>.

<strong>Multiplying</strong>: every term hits every term. Nobody gets skipped (FOIL for two binomials, which is just the two-person version of the rule).
(x + 3)(x - 2) = x^2 - 2x + 3x - 6 = <strong>x^2 + x - 6</strong>.

<strong>Special products</strong> (memorize them, they show up constantly, they are the celebrities of algebra):
• (a + b)^2 = a^2 + 2ab + b^2. So 103^2 = 100^2 + 2(100)(3) + 9 = 10,609.
• (a - b)^2 = a^2 - 2ab + b^2.
• (a + b)(a - b) = <strong>a^2 - b^2</strong> (difference of squares). The middle terms cancel each other out. 49 x 51 = 50^2 - 1 = 2,499.

Never: (a + b)^2 = a^2 + b^2. The missing middle term 2ab is the most common algebra crime, and the 2ab always shows up to the crime scene.

<strong>Remainder theorem</strong>, the tea: the remainder when f(x) is divided by (x - c) equals f(c). If f(c) = 0, then (x - c) divides evenly, so it is a factor. One quick plug-in tells you the whole story.

Long division of polynomials works like number long division, and helps hunt down roots (the next concept's whole deal).

Why care: orbits, signal approximations, and curve-fitting all use polynomials. A polynomial of degree n is fixed by n + 1 points. Give it enough points and it has no secrets left.`,
      memory: 'FOIL: First, Outer, Inner, Last. But the real rule is the gossip-chain version: every term talks to every term.',
      shortcut: 'Squares near a round number: 47^2 = (50 - 3)^2 = 2500 - 300 + 9 = 2,209. Difference of squares: 38 x 42 = 40^2 - 2^2 = 1,596. Party tricks, free of charge.',
      examTip: '(a + b)^2 is NOT a^2 + b^2. Do not forget the 2ab. Test it with a = b = 1: left is 4, the wrong version gives 2. The liar gets caught.',
      facts: ["(a+b)^2 = a^2 + 2ab + b^2", "(a+b)(a-b) = a^2 - b^2", "Degree = highest power", "Like terms combine", "Remainder theorem", "n + 1 points fix a degree-n polynomial"]
    },
    {
      id: 'roots-and-factors', title: 'Roots, Factors and End Behavior', tags: ['poly', 'func'],
      chain: ["Root = where f(x) = 0", "Root c means factor (x - c)", "Degree n has n roots", "Some may be complex", "End behavior follows the leading term"],
      blurb: 'Okay, so the roots of a polynomial are the spots where its graph touches zero. Find them and you can rebuild the whole thing from the receipts.',
      detail: `Okay, so a <strong>root</strong> (or zero) of f is a value where f(x) = 0. On the graph, it is the spot where the curve meets the x-axis. The floor. The curve got caught touching the floor.

<strong>Root-factor link</strong>, the juiciest bit: if c is a root, then (x - c) is a factor. Roots and factors are the same gossip told two ways.
• f(x) = (x - 1)(x + 2)(x - 4) has roots 1, -2, 4.

<strong>Fundamental theorem of algebra</strong>: a degree-n polynomial has exactly <strong>n roots</strong> if you count complex ones and repeats. A cubic has 3. A quadratic has 2 (like x^2 + 1 = 0, roots i and -i, both complex, so that curve never touches the floor but the roots still exist, just off the map).

<strong>Rational root theorem</strong>, the detective tool: possible rational roots are (factors of the constant) / (factors of the leading coefficient). For x^3 - 6x^2 + 11x - 6: try +/-1, 2, 3, 6. Test x = 1: 1 - 6 + 11 - 6 = 0. Bingo, so (x - 1) is a factor, and the rest factors as (x - 2)(x - 3). Roots: <strong>1, 2, 3</strong>.

<strong>Multiplicity</strong>: a repeated root, like (x - 2)^2, makes the graph touch the axis and bounce off like it saw its ex, instead of crossing.

<strong>End behavior</strong> depends on the degree and the leading coefficient (the boss term who controls the far edges):
• Even degree, positive leading: both ends go up (like x^2).
• Odd degree, positive leading: left down, right up (like x^3).
• Negative leading coefficient: flip it.

Turning points: at most (degree - 1).

Real-life: engineers find the roots of the characteristic polynomial to tell if a system is stable. Same idea as finding resonances in a circuit. Roots tell you who is about to blow up the party.`,
      memory: 'Root = a place the curve hits the floor. If x = c is the floor-hit, (x - c) is the ticket that got it in.',
      shortcut: 'Test the easy suspects first: x = 1, -1, 2, -2. If f(c) = 0, you found a factor. Divide it out and you have a smaller, less dramatic problem.',
      examTip: 'A cubic must cross the x-axis at least once (odd degree ends point in opposite directions, so it has no choice). An even degree curve might never touch it.',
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
      blurb: 'Okay, so exponents are shorthand for "multiply it by itself a bunch", and five tiny rules let you handle 2^100 without even touching a calculator.',
      detail: `Okay, so <strong>a^n</strong> means a multiplied by itself n times. Lazy shorthand for a long gossip chain. 2^5 = 2 x 2 x 2 x 2 x 2 = 32.

The rules (same base a, the base is the family name and the rules only work inside one family):
• <strong>a^m x a^n = a^(m+n)</strong>. 2^3 x 2^4 = 2^7 = 128.
• <strong>a^m / a^n = a^(m-n)</strong>. 2^7 / 2^3 = 2^4 = 16.
• <strong>(a^m)^n = a^(mn)</strong>. (2^3)^2 = 2^6 = 64.
• <strong>a^0 = 1</strong> (any non-zero a). Plot twist, but it makes sense: a^3 / a^3 = a^0 = 1, anything divided by itself is 1.
• <strong>a^(-n) = 1 / a^n</strong>. 2^-3 = 1/8. A negative power does not make things negative, it just flips them upside down.
• <strong>a^(1/n) = nth root</strong>. 9^(1/2) = 3. 8^(1/3) = 2. And a^(m/n) = (nth root of a)^m.

Mixed bases: (ab)^n = a^n b^n. But (a + b)^n is NOT a^n + b^n. That is the same 2ab crime from the polynomials section, back for round two.

Powers of 2 every computer person knows (the celebrities of the binary world):
• 2^10 = 1,024 (about a thousand). 2^20 = about a million. 2^30 = about a billion.
• 2^8 = 256 (one byte). 2^16 = 65,536. 2^32 = about 4.29 billion.

Scientific notation uses powers of 10: 3 x 10^8. Multiply by adding exponents. Same rule, new outfit.

Powers of 4 for DNA, since DNA has 4 letters: a 10-letter DNA word has 4^10 = <strong>1,048,576</strong> possibilities. A 20-letter one has about 10^12.

Exponents grow brutally. Here is the legend: a chess board, 1 grain on square 1, doubling each square. Square 64 has 2^63 = 9.2 x 10^18 grains. More than the world's rice for centuries. The last squares are the ones that bankrupt the king.`,
      memory: 'Multiply same base: ADD powers. Power of a power: MULTIPLY powers. Anything to the zero: 1. Negative: flip it upside down.',
      shortcut: '2^10 is about 1,000, so 2^n is about 1,000^(n/10). 2^40 is about 1 trillion. This is how you estimate bits, bytes and DNA combos in your head, no calculator needed.',
      examTip: 'You need the same base to combine powers. 2^3 x 3^2 does NOT become 6^5. Different families do not get to merge.',
      facts: ["a^m x a^n = a^(m+n)", "(a^m)^n = a^(mn)", "a^0 = 1", "a^-n = 1/a^n", "2^10 = 1,024", "4^10 = 1,048,576"]
    },
    {
      id: 'growth-decay', title: 'Exponential Growth and Decay', tags: ['expo'],
      chain: ["Multiply by the same factor each step", "A = A0 x b^t", "Continuous: A0 e^(rt)", "Doubling time and half-life", "Rule of 70"],
      blurb: 'Okay, so bacteria, bank accounts and radioactive atoms all follow the same curve. Change grows with size, so it snowballs up or fades away. Rumors work exactly like this.',
      detail: `Okay, so when change each step is a fixed <strong>percentage</strong> (not a fixed amount), you get exponential behavior. Big things change big, small things change small, and the gap explodes.

<strong>A = A0 x b^t</strong> (A0 is the starting amount, b = growth factor per step, t = number of steps).
• Bacteria doubling every 20 min: N = N0 x 2^(t / 20). After 10 hours (30 doublings): 2^30 = about a billion times larger. One bacterium, one billion gossips by tomorrow.
• Bank: 1,000 at 5% per year: 1000 x 1.05^10 = <strong>1,629</strong> after 10 years.

<strong>Continuous version</strong>: <strong>A = A0 e^(rt)</strong>, where e = 2.71828 (the number nature picks when growth never takes a break). Growth if r &gt; 0, decay if r &lt; 0.

<strong>Doubling time</strong> = ln(2) / r = 0.693 / r. (ln is the natural log, up next in the Logarithms concept.)
<strong>Half-life</strong> = ln(2) / |r|. Carbon-14 half-life = 5,730 years.

<strong>Rule of 70</strong>, the tea: at r percent growth, doubling time is about <strong>70 / r</strong> periods. 7% growth doubles in 10 periods. A 3.5% economy doubles in 20 years.

Decay is the same story run backward: after n half-lives, the amount left is (1/2)^n. After 5 half-lives, 3%. After 10, 0.1%. It never quite hits zero, it just gets embarrassingly small.

Contrast with linear: linear adds the same amount each step, exponential multiplies by the same factor. Linear loses the race eventually, every time. Slow and steady does NOT win here.

Where you will meet it:
• Cell cultures and viral spread (early on, before the crowd runs out of new people to infect).
• Radioactive dating and drug clearance (half-life).
• Protein dilution in growing cells (halves each doubling).
• Compound interest and debts. Debt is exponential gossip too, and it talks about you.
• In neurons: the RC decay of voltage, e^(-t / tau).`,
      memory: 'Exponential = a rumor with a multiplier. Each person tells two more, so the crowd doubles, then doubles again, then the whole town knows.',
      shortcut: 'Rule of 70: doubling time is about 70 / (percent growth). Rule of 72 is the friendlier cousin that divides evenly by more numbers. Both are mental-math gold.',
      examTip: 'Do not mix up "5% more" (multiply by 1.05) with "5 more" (add 5). Percent per step means exponential. Examiners set this trap on purpose.',
      facts: ["A = A0 b^t", "A = A0 e^(rt)", "Doubling time = ln 2 / r", "Rule of 70", "5 half-lives leaves about 3%", "1.05^10 = 1.629"]
    },
    {
      id: 'logarithms', title: 'Logarithms', tags: ['expo'],
      chain: ["Log asks: what power?", "log_b(x) = y means b^y = x", "Turns multiplying into adding", "Natural log uses e", "Change of base"],
      blurb: 'Okay, so a logarithm asks exactly one nosy question: "what exponent do I need?" It is the undo button for exponents, and exponents cannot hide from it.',
      detail: `Okay, so <strong>log_b(x) = y</strong> means <strong>b^y = x</strong>. It is the nosy neighbor asking: "To what power must I raise b to get x?"

• log_10(1000) = <strong>3</strong>, because 10^3 = 1000.
• log_2(32) = <strong>5</strong>, because 2^5 = 32.
• log_b(1) = 0 (any b). log_b(b) = 1.
• <strong>ln</strong> = log base e (natural log). ln(e) = 1.

Superpower rules (they turn hard operations into easy ones, that is the whole trick):
• <strong>log(xy) = log x + log y</strong> (multiply becomes add).
• <strong>log(x / y) = log x - log y</strong> (divide becomes subtract).
• <strong>log(x^n) = n log x</strong> (the power drops down from its high horse).

Fun history: slide rules used these rules for centuries to multiply by sliding rulers. Engineers literally landed on the moon with this gossip.

Example: how many digits does 2^100 have? log10(2^100) = 100 x 0.301 = 30.1, so 31 digits.

<strong>Change of base</strong>: log_b(x) = ln(x) / ln(b). log_2(10) = ln 10 / ln 2 = 3.32. That tells you 10 decimal digits take about 3.32 bits each.

<strong>Solving exponentials</strong>: 2^x = 50. Take logs of both sides: x = log 50 / log 2 = 1.699 / 0.301 = <strong>5.64</strong>. (Same as "how many doublings from 1 to 50 cells": 5.64. Hello, regrowth after damage.)

Useful values to keep in your pocket: log10(2) = 0.301, log10(3) = 0.477, ln(2) = 0.693, ln(10) = 2.303.

Warning, the one rule of the club: log of zero or a negative number is undefined (for real numbers). The bouncer will not let them in.`,
      memory: 'Log = "how many times do I multiply?" log_2(8) = 3 because you multiply 2 three times. For base 10 it basically counts the zeros.',
      shortcut: 'Digits in a number = floor(log10 x) + 1. Bits needed = log2(x) = 3.32 x (number of decimal digits). A 12-digit number needs about 40 bits.',
      examTip: 'log(x + y) does NOT equal log x + log y. The sum rule works for PRODUCTS inside the log, not sums. Another classic trap.',
      facts: ["log_b(x) = y means b^y = x", "log(xy) = log x + log y", "log(x^n) = n log x", "log10(2) = 0.301", "ln(e) = 1", "log2(10) = 3.32"]
    },
    {
      id: 'log-scales', title: 'Log Scales in the Real World', tags: ['expo'],
      chain: ["Huge ranges are hard to plot", "Take the log", "Each step = multiply by a factor", "pH, decibels, Richter", "Straight lines mean exponential"],
      blurb: 'Okay, so when numbers span a trillion-fold range, the world quietly switches to logs. That is why pH, decibels and earthquakes all use those odd-looking scales.',
      detail: `Okay, so a <strong>log scale</strong> puts equal distance between equal <strong>ratios</strong>, not equal differences. 1, 10, 100, 1000 are evenly spaced, like four friends who each earn ten times more than the last.

Famous ones:
• <strong>pH = -log10[H+]</strong>. pH 3 versus pH 6: 1,000 times more H+. Three pH steps, a thousand times the drama.
• <strong>Decibels</strong>: dB = 10 log10(I / I0). +10 dB = 10x intensity. +3 dB is about 2x.
• <strong>Richter / moment magnitude</strong>: each whole step = about 31.6 times more energy (10^1.5). A magnitude 7 releases about 1,000 times the energy of a 5.
• <strong>Phred quality scores</strong> in DNA sequencing: Q = -10 log10(P_error). Q30 = 1 error in 1,000.
• <strong>Information</strong>: bits = log2(possibilities).
• <strong>Stellar magnitude</strong>, and audio gain.

<strong>Semi-log plots</strong>: log y-axis, normal x-axis. Exponential growth plots as a straight line, whose slope is the growth rate. A bacterial growth curve on a log axis shows a clean line during growth. The snowball becomes a ruler.

<strong>Log-log plots</strong>: both axes log. Power laws (y = a x^k) become straight lines, with slope k. EEG power spectra (about 1 / f) look straight on log-log.

Plot twist: the brain does it too. Your ears and eyes respond roughly logarithmically, so a 10x louder sound feels about 2x louder. That is the Weber-Fechner law, and your senses have been gossiping in logs your whole life.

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
      blurb: 'Okay, so how many ways can things be arranged or picked? The answers get huge fast, and that explosion is exactly why passwords and DNA are interesting.',
      detail: `Okay, so <strong>counting principle</strong> first: independent choices multiply. 3 shirts x 4 pants = <strong>12</strong> outfits. Every shirt gossips with every pair of pants.

<strong>Factorial</strong>: n! = n x (n-1) x ... x 1. 5! = 120. 10! = 3,628,800. 0! = 1 by convention (yes, really, nobody argues with it).
• 5 people in a line: 5! = 120 orders. Five friends, 120 ways to fight over who stands where.

<strong>Permutations</strong> (order matters, like a podium): pick k from n in order.
<strong>P(n, k) = n! / (n - k)!</strong>. Gold, silver, bronze among 8 runners: 8 x 7 x 6 = <strong>336</strong>.

<strong>Combinations</strong> (order ignored, like a committee): <strong>C(n, k) = n! / (k! (n - k)!)</strong>.
• Choose 3 runners from 8 for a relay team: 336 / 6 = <strong>56</strong>.
• Poker hands, 5 from 52: C(52, 5) = <strong>2,598,960</strong>.
• Lottery 6 from 49: C(49, 6) = <strong>13,983,816</strong>. Good luck, honey.

Why divide by k!? Because each group of k got counted k! times, once for every order the same people could line up in. Same crew, different seating chart, same committee.

Combinations with symmetry: C(n, k) = C(n, n - k). Choosing who goes also chooses who stays home.

<strong>Pascal's triangle</strong>: each entry is the sum of the two above it. Row n gives the C(n, k) values: 1, 4, 6, 4, 1. They are also the coefficients of (a + b)^4 (hello again, polynomials).

Subsets: a set of n things has 2^n subsets. 10 genes ON/OFF: 1,024 patterns.

Biology tie-in: how many ways to arrange the 4 DNA bases in a 5-letter word? 4^5 = 1,024 (repetition allowed, so power, not factorial).`,
      memory: 'Permutation = Position matters (a podium). Combination = Committee (just who is in). Committees are smaller because order is ignored.',
      shortcut: 'Cancel before multiplying: C(10, 3) = (10 x 9 x 8) / (3 x 2 x 1) = 720 / 6 = 120. Never compute the full factorials, they are drama queens.',
      examTip: 'Ask: "does swapping two picks give a different outcome?" Yes, permutation. No, combination.',
      facts: ["5! = 120", "P(n,k) = n!/(n-k)!", "C(n,k) = n!/(k!(n-k)!)", "C(52,5) = 2,598,960", "C(49,6) = 13,983,816", "n things have 2^n subsets"]
    },
    {
      id: 'probability-basics', title: 'Probability Basics', tags: ['prob'],
      chain: ["P = favorable / total", "Between 0 and 1", "Complement: 1 - P", "OR: add (minus overlap)", "AND (independent): multiply"],
      blurb: 'Okay, so probability is just counting with a denominator. Learn five rules and most puzzles fall apart in front of you.',
      detail: `Okay, so <strong>P(event) = favorable outcomes / total outcomes</strong> (when all outcomes are equally likely). Count the ways it can happen, divide by all the ways anything can happen. That is the whole secret.

• Fair coin heads: 1/2. Die shows a 5: 1/6.
• Two dice sum to 7: 6 combos out of 36 = <strong>1/6</strong>.

Range: 0 (impossible) to 1 (certain). Nothing gets to be more than 100% likely, no matter how confident it sounds.

The rules:
• <strong>Complement</strong>: P(not A) = 1 - P(A). "At least one" problems love it.
• <strong>OR</strong> (mutually exclusive): add. P(1 or 2 on a die) = 2/6.
• <strong>OR</strong> (general): P(A or B) = P(A) + P(B) - P(A and B). Subtract the overlap or you count the shared gossip twice.
• <strong>AND</strong> (independent): multiply. Two heads in a row: 1/2 x 1/2 = <strong>1/4</strong>.

<strong>"At least one" shortcut</strong>: P(at least one 6 in 4 rolls) = 1 - (5/6)^4 = 1 - 0.482 = <strong>51.8%</strong>. (Famous: a gambler's puzzle that inspired early probability theory. Gamblers basically invented this field.)

<strong>Birthday paradox</strong>, the juicy one: in a group of 23 people there is a better than 50% chance two share a birthday. P(no match) = 365/365 x 364/365 x ... = 0.493 for 23. Counterintuitive because we count PAIRS (253 pairs), not people. Everyone is secretly comparing notes with everyone.

<strong>Gambler's fallacy</strong>: after 5 heads in a row, the next flip is still 50/50. Coins have no memory. They do not hold grudges.

Law of large numbers: with many trials, the observed frequency approaches the true probability. 10 flips can give 7 heads. 10,000 flips will be near 5,000. Flukes fade when the crowd gets big.

Same idea in EEG: single trials are noisy but averages converge.`,
      memory: '"At least one" = 1 minus "none". AND = multiply. OR = add (and subtract the overlap so you do not double-count the same gossip).',
      shortcut: 'For "at least one" questions, always compute the opposite ("none") and subtract from 1. Much simpler than adding up every case.',
      examTip: 'Multiply only when events are INDEPENDENT. Drawing cards without replacement changes the odds for the next draw, because the deck remembers.',
      facts: ["P = favorable / total", "P(not A) = 1 - P(A)", "Independent AND: multiply", "Two dice sum 7: 1/6", "23 people: >50% birthday match", "Coins have no memory"]
    },
    {
      id: 'conditional-bayes', title: 'Conditional Probability and Bayes', tags: ['prob'],
      chain: ["P(A|B) = given B happened", "Reduces the possible world", "Bayes flips the question", "Prior x likelihood", "Base rates matter a lot"],
      blurb: 'Okay, so this is the idea that explains why a 99% accurate test can still be wrong most of the time. Best gossip in all of statistics, no contest.',
      detail: `Okay, so <strong>conditional probability</strong>: P(A | B) = chance of A <em>given</em> B already happened. New info shrinks the world you are guessing in. <strong>P(A|B) = P(A and B) / P(B)</strong>.

Example: a card is red (B). Chance it is a heart (A)? 13 hearts out of 26 red cards = 1/2.

<strong>Bayes' theorem</strong> flips the question around: <strong>P(A|B) = P(B|A) x P(A) / P(B)</strong>.

Now the famous test paradox, hold onto your seat:
• A disease affects 1% of people (prevalence).
• Test: 99% sensitivity (catches 99% of sick people), 5% false positive rate.
• You test positive. How likely are you sick?

Count out 10,000 people, and do not trust your gut:
• 100 are sick, so 99 test positive.
• 9,900 are healthy, and 5% of them (495) test positive falsely.
• Total positives: 99 + 495 = 594. Sick among them: 99 / 594 = <strong>16.7%</strong>.

Plot twist: a "99% accurate" test, and a positive result is only about 1 in 6 likely to be real. The tea is that the disease is rare, so false alarms from the huge healthy crowd outnumber true hits. This is the <strong>base rate effect</strong>, and the base rate is the loudest voice in the room.

Where Bayes matters:
• Medical screening, spam filters, forensic evidence.
• <strong>BCI classifiers</strong>: if a "yes" command is rare, even a good detector causes lots of false triggers.
• <strong>Intrusion detection</strong> in cybersecurity: rare attacks, tons of benign traffic, so a 1% false alarm rate buries analysts in fake alerts.
• Updating beliefs: prior, then evidence, then posterior.

Bayesian thinking: start with a prior belief (what you thought before the gossip), update with data. Strong evidence moves you a lot, weak evidence a little. Smart people change their minds in proportion to the receipts.`,
      memory: 'Always ask "out of how many?" Draw a 10,000-person crowd and count heads. The base rate is the loudest voice in the room.',
      shortcut: 'Natural frequencies beat formulas: picture 1,000 or 10,000 people, split into groups, and count true and false positives.',
      examTip: 'P(A|B) and P(B|A) are NOT the same. "Most terrorists are men" is far from "most men are terrorists". Confusing them is the prosecutor\'s fallacy.',
      facts: ["P(A|B) = P(A and B) / P(B)", "Bayes: P(A|B) = P(B|A) P(A) / P(B)", "1% prevalence, 99% sensitive, 5% false pos: 16.7%", "Base rate matters", "Posterior = updated belief", "Prosecutor's fallacy"]
    },
    {
      id: 'expected-binomial', title: 'Expected Value and the Binomial', tags: ['prob'],
      chain: ["Average over outcomes", "E = sum of value x probability", "Repeated yes/no trials", "P(k) = C(n,k) p^k (1-p)^(n-k)", "Mean np, SD sqrt(npq)"],
      blurb: 'Okay, so expected value is what you would get on average if you played forever, and the binomial is the formula for "how many successes in n tries".',
      detail: `Okay, so <strong>expected value</strong>: <strong>E = sum of (value x probability)</strong>. It is the long-run average, the "where does the gossip settle" number.
• A die: (1+2+3+4+5+6) / 6 = <strong>3.5</strong>. You never roll a 3.5, but that is the long-run average.
• Lottery: ticket costs 2, jackpot 10 million at 1 in 14 million: E = 10,000,000 / 14,000,000 = 0.71, so you lose about 1.29 per ticket on average (ignoring small prizes).
• Casinos exist because E is negative for you. The house always knows the tea.

<strong>Binomial distribution</strong>: n independent yes/no trials, each success with probability p.
<strong>P(exactly k) = C(n, k) p^k (1-p)^(n-k)</strong>. (That C(n, k) is the combination from the counting concept, counting which trials were the winners.)

Example: 10 fair coin flips, exactly 5 heads: C(10, 5) x (1/2)^10 = 252 / 1024 = <strong>24.6%</strong>.
• Exactly 8 or more heads: (45 + 10 + 1) / 1024 = 56/1024 = <strong>5.5%</strong>. Unusual but not shocking.

<strong>Mean = n p</strong>. <strong>SD = sqrt(n p (1 - p))</strong>. (SD is the standard deviation, how far results usually wander from the mean.)
• 100 flips: mean 50, SD = sqrt(25) = 5. So 40 to 60 heads covers about 95% of outcomes.

Where it shows up:
• <strong>BCI accuracy</strong>: 40 test trials, true accuracy 50% (pure chance). Mean 20 correct, SD about 3.2. Getting 26 right (65%) is about 1.9 SD above chance, so p about 0.04. That is why you need enough trials before bragging. One lucky streak is not a talent.
• Quality control: how many defective items in a batch.
• <strong>Dilution/partitioning</strong>: when a cell divides, each of N molecules goes to a daughter with p = 1/2. The count in one daughter is binomial: mean N/2, SD sqrt(N)/2.

Expected value of a sum is the sum of the expected values, always (even if dependent). Rare case where math plays fair.`,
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
      blurb: 'Okay, so you have a giant pile of numbers and someone says "just give me one." Plot twist: one number lies. You need two, where the middle is and how wild the crowd is.',
      detail: `Okay, so here is the tea on <strong>center</strong>. There are three suspects, and they all answer "what is typical?" in their own dramatic way.
• <strong>Mean</strong> = sum / count. The people-pleaser. Listens to everybody, so one loud outlier drags it around.
• <strong>Median</strong> = middle value when sorted. The cool-headed one. Ignores the extremes completely.
• <strong>Mode</strong> = most frequent value. The popularity contest winner.

The juicy part: salaries. Nine people earn 40k and one earns 1 million. The mean says 136k (the boss loves this number). The median says <strong>40k</strong> (the actual truth about the typical person). That is why reports about incomes and house prices use the median. The mean is basically lying with a straight face.

Now the <strong>spread</strong>, aka how chaotic the crowd is.
• <strong>Range</strong> = max - min. Cheap and easy, and easily fooled by one weirdo.
• <strong>Variance</strong> = average of squared distances from the mean. (Squared, so misses on both sides cannot cancel each other out. Gossip does not cancel out either.)
• <strong>Standard deviation (SD)</strong> = square root of variance. Same units as your data, so it is the one humans actually understand.

Worked example: data 2, 4, 4, 4, 5, 5, 7, 9.
• Mean = 40 / 8 = <strong>5</strong>.
• Squared deviations: 9, 1, 1, 1, 0, 0, 4, 16 = 32.
• Variance = 32 / 8 = 4. SD = <strong>2</strong>.

Sample vs population drama: if your data is only a <em>sample</em> (a few people from the crowd), divide by <strong>n - 1</strong> instead of n. That is Bessel's correction. Why? A sample's mean sits suspiciously close to its own data, closer than the true mean does, so the spread looks smaller than it really is. The fix is a tiny honesty tax.

<strong>Quartiles and IQR</strong>: the middle 50% of the data lives between Q1 and Q3. A common outlier rule: anything more than 1.5 x IQR past the quartiles gets side-eyed. A boxplot draws all this gossip in one picture.

Link to the brain stuff: in EEG work, the median and IQR shrug off artifacts way better than the mean and SD. One 500 microvolt blink wrecks the mean of a quiet recording, but the median barely flinches. Neighbors, remember: pick the stat that does not panic.`,
      memory: 'The mean is the seesaw pivot, the median is the middle kid in the lineup, and the SD is how far the kids typically wander from the pivot while the teacher is not looking.',
      shortcut: 'Quick SD guess, no calculator drama: for roughly bell-shaped data, SD is about range / 4 (for 30 or so points) or range / 6 for larger sets.',
      examTip: 'Skewed data or outliers? Report the median, because the mean got bribed. Symmetrical, clean data? Mean and median agree and everyone gets along.',
      facts: ["Mean = sum / n", "Median resists outliers", "Variance = mean squared deviation", "SD = sqrt(variance)", "Sample: divide by n - 1", "Outlier: 1.5 x IQR"]
    },
    {
      id: 'normal-distribution', title: 'The Normal Distribution', tags: ['stats'],
      chain: ["Bell-shaped curve", "Mean in the middle", "SD sets the width", "68 - 95 - 99.7 rule", "z-score = steps from the mean"],
      blurb: 'The famous bell curve, the celebrity of statistics. Heights, errors and noise all show up to its party, thanks to one of the best tricks in math.',
      detail: `Okay, so here is something wild. Tons of stuff piles up in a symmetrical <strong>bell curve</strong> around its mean: heights, test scores, measurement errors, thermal noise. Nature has a favorite shape and this is it.

The <strong>68-95-99.7 rule</strong> is the gossip cheat sheet (within 1, 2, 3 SD of the mean):
• <strong>68%</strong> within 1 SD. The regulars.
• <strong>95%</strong> within 2 SD (more exactly 1.96). Almost everybody.
• <strong>99.7%</strong> within 3 SD. Anyone outside this is a headline.

<strong>z-score</strong>: z = (x - mean) / SD. Translation: "how many SDs from average are you?"
• IQ has mean 100 and SD 15. IQ 130 means z = 2. About 2.3% are higher.
• Adult male height: mean about 175 cm, SD about 7 cm. At 189 cm, z = 2 (taller than 97.7% of guys).

<strong>Why is it everywhere? The Central Limit Theorem.</strong> Plot twist: add up lots of small independent random effects and the total ends up bell-shaped, even if each little effect is not. That is why noise (the sum of countless tiny jiggles) is nearly always Gaussian. Chaos averages itself into a very polite shape.

Where it shows up:
• Noise in an EEG amplifier: reading = signal + Gaussian noise.
• Quality control: "six sigma" means defects beyond 6 SD, about 3.4 per million.
• Flagging weirdos: |z| &gt; 3 is rare (0.3%).
• Standardizing different scales by converting to z-scores before comparing apples to oranges.

Big warning though: not everything is normal! Incomes, earthquake sizes, word frequencies and EEG power are skewed or follow power laws. Those are the drama queens that refuse to be bell-shaped. Look at a histogram before you assume a bell.`,
      memory: '68, 95, 99.7: say it like a phone number you actually want to remember. Within one, two, three SDs, and then it gets awkward.',
      shortcut: 'For z, remember: z = 1 is the 84th percentile, z = 2 the 97.7th, z = 3 the 99.9th. Handy for "how unusual is this?" in seconds.',
      examTip: 'The 95% interval uses 1.96 SDs, not exactly 2. Close enough for gossiping in the hallway, but use 1.96 in a formal calculation.',
      facts: ["68% within 1 SD", "95% within 1.96 SD", "99.7% within 3 SD", "z = (x - mean) / SD", "CLT: sums become normal", "Six sigma: 3.4 defects per million"]
    },
    {
      id: 'sampling-confidence', title: 'Sampling and Confidence Intervals', tags: ['stats'],
      chain: ["Sample, not everyone", "Sample mean wobbles", "Standard error = SD / sqrt(n)", "95% CI = mean +/- 1.96 SE", "4x data halves the wobble"]
,
      blurb: 'You cannot ask everyone, so you ask a few and admit how wrong you might be. The square-root rule tells you how many "a few" costs you, and it is rude.',
      detail: `Okay, so you almost never get to measure the whole population. Too big, too expensive, too many people hiding. So you grab a <strong>sample</strong> and estimate. The tea: a different sample gives a slightly different answer, and the size of that wobble has a name, the <strong>standard error</strong>:
<strong>SE = SD / sqrt(n)</strong>.

Here is the rude part: <strong>quadruple the sample to halve the error</strong>. n = 100 gives SE = SD / 10. n = 400 gives SE = SD / 20. Four times the work for half the doubt. Painfully slow returns.

<strong>95% confidence interval</strong> for a mean: <strong>mean +/- 1.96 x SE</strong>.
• Sample of 100 people, mean height 175, SD 7: SE = 0.7. CI: 175 +/- 1.4, i.e. <strong>173.6 to 176.4</strong>.

Polls, the famous gossip machine: for a proportion p, SE = sqrt(p(1-p)/n). With p = 0.5 and n = 1,000: SE = 0.0158, so margin of error = 1.96 x 0.0158 = <strong>+/- 3.1%</strong>. That is why polls usually ask about 1,000 people and brag about a 3% margin.

What "95% confident" really means: if you repeated the whole study many times, 95% of the intervals built this way would contain the true value. It does NOT mean "95% chance this particular interval is right." Plot twist: even many scientists fumble this one at parties.

Bias beats size, and this is the juicy bit. A sample of 1 million from a biased source (an online poll that only superfans answer) is worse than 1,000 randomly chosen people. A huge crowd of the wrong people is still the wrong people. <strong>Random sampling</strong> is the antidote.

Neighbor link: same math as <strong>EEG averaging</strong>. Averaging N trials cuts noise by sqrt(N). 100 trials makes it 10 times cleaner. Want 100 times cleaner? That is 10,000 trials. Ouch.

Quick sample-size thought: to cut the margin of error from 3% to 1.5%, you need 4,000 people, not 2,000.`,
      memory: 'Standard error shrinks with the SQUARE ROOT of n. Four times the data, half the doubt. Diminishing returns are baked in, like a gym membership.',
      shortcut: 'Poll margin of error is about 1 / sqrt(n). 1,000 people: 1 / 31.6 = 3.2%. 2,500 people: 2%. Instant.',
      examTip: 'A bigger sample does not fix a biased sample. Random selection matters more than size, every single time.',
      facts: ["SE = SD / sqrt(n)", "95% CI = mean +/- 1.96 SE", "Poll of 1000: +/- 3.1%", "4x data = half the error", "Same math as EEG averaging", "Bias beats size"]
    },
    {
      id: 'hypothesis-correlation', title: 'P-values, Correlation and Not Fooling Yourself', tags: ['stats'],
      chain: ["Assume nothing is going on", "How surprising is the data?", "P-value = that surprise", "Correlation is not causation", "Many tests = false alarms"],
      blurb: 'How scientists decide if a result is real or just luck, plus the five ways everyone fools themselves, including me and you. Yes, you.',
      detail: `Okay, so here is how a <strong>hypothesis test</strong> works. You play devil's advocate and assume the boring explanation (<strong>null hypothesis</strong>: nothing is going on, no effect). Then you ask: "if the boring story were true, how surprising would my data be?" That probability is the <strong>p-value</strong>.

• p = 0.03 means: "if nothing were going on, data this extreme (or more) would show up 3% of the time." Typical cutoff: p &lt; 0.05.
• It is NOT "97% chance the effect is real". It is NOT the probability the null is true. Everybody says this wrong, so now you know better than half the internet.

<strong>Correlation (r)</strong> ranges from -1 to +1: how well points follow a straight line. r = 0.9 is a tight uphill cloud. r = 0 means no line (but maybe a curve, sneaky). r squared is the fraction of variation explained.

<strong>Correlation is not causation.</strong> Ice-cream sales and drownings both rise in summer. Does ice cream drown people? No. Heat is the hidden third party pulling both strings (a <strong>confounder</strong>). Every juicy rumor has one of these.

<strong>The multiple-comparisons trap</strong>, the real scandal: test 20 unrelated things at p &lt; 0.05 and the chance that at least one looks "significant" by pure luck is 1 - 0.95^20 = <strong>64%</strong>. Check 1,000 EEG features against a label and ~50 pass by chance alone. This is exactly how weak BCI papers get fooled.

More ways to get played:
• <strong>Overfitting</strong>: a model that memorizes the noise like a gossip who remembers every detail and none of the truth. Fix: test on data it never saw (cross-validation).
• <strong>Selection bias</strong> and <strong>survivorship bias</strong> (only the planes that returned from WWII missions were studied, but the missing ones had the fatal holes).
• <strong>p-hacking</strong>: torturing the data with many analyses until one confesses.
• <strong>Statistically significant is not important</strong>: with a million samples, a tiny useless effect gets p &lt; 0.001.

Good habits: decide your test BEFORE looking, report effect sizes and confidence intervals, replicate, and correct for multiple tests (Bonferroni: divide the threshold by the number of tests).`,
      memory: 'P-value = "how embarrassed would the boring explanation be?" Tiny p means it is mortified, so you start doubting the boring story.',
      shortcut: 'Bonferroni in one line: running k tests? Use a threshold of 0.05 / k. For 20 tests, require p < 0.0025.',
      examTip: 'Never read p as "probability the hypothesis is true". It is the probability of the DATA given the null, which is a different thing (Bayes, the sequel, is waiting).',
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
      blurb: 'The curve of a thrown ball, a satellite dish and a car headlight. Find the tip and you have cracked most of the case.',
      detail: `Okay, so the graph of <strong>y = a x^2 + b x + c</strong> is a <strong>parabola</strong>, the shape that shows up everywhere once you start noticing it.
• a &gt; 0: opens up (a smile, has a minimum). a &lt; 0: opens down (a frown, has a maximum). Bigger |a| means a skinnier, more dramatic curve.
• <strong>Vertex</strong> (the tip, the turning point) sits at <strong>x = -b / (2a)</strong>. Plug it back in for the y value.
• It is a perfect mirror around the vertical line through the vertex. Symmetry is free gossip.
• y-intercept: c. x-intercepts: the roots (quadratic formula, remember her?).

Example: y = x^2 - 4x + 3.
• Vertex x = 4 / 2 = 2. y = 4 - 8 + 3 = -1. Vertex <strong>(2, -1)</strong>.
• Roots: (x - 1)(x - 3) = 0, so x = 1 and x = 3.
• y-intercept 3.

<strong>Vertex form</strong>: y = a (x - h)^2 + k, vertex at (h, k). Here y = (x - 2)^2 - 1. You get it by completing the square, which is just moving the vertex info into the open.

Now the real-world tea. Ball thrown up at 20 m/s: h(t) = 20t - 4.9t^2.
• Vertex at t = 20 / 9.8 = 2.04 s (highest point), height = 20(2.04) - 4.9(2.04)^2 = <strong>20.4 m</strong>.
• Lands at t = 4.08 s. Exactly double, because of that symmetry.

Optimization shortcut: the max or min of a quadratic is always at the vertex. A farmer with 100 m of fence along a river: area = x(100 - 2x), vertex at x = 25, area 1,250 m^2. Sneaky, but the vertex always knows.

Parabolic mirrors bounce parallel rays to one point, so satellite dishes and telescopes use them. Everybody gathers at the focus to share the signal.`,
      memory: 'The vertex is the turning point, sitting exactly halfway between the two roots. Symmetry is free information, so take it.',
      shortcut: 'The vertex x is the AVERAGE of the two roots. Roots 1 and 3, vertex at 2. No formula needed once you have the roots.',
      examTip: 'The vertex gives the max or min. For "what is the biggest/smallest value" questions on a quadratic, skip the drama and go straight to the vertex.',
      facts: ["Vertex x = -b / 2a", "a > 0 opens up", "Roots: x-intercepts", "Vertex form a(x-h)^2 + k", "Ball: h = 20t - 4.9t^2 peaks at 20.4 m", "Dishes use parabolas"]
    },
    {
      id: 'exp-log-graphs', title: 'Exponential and Log Graphs', tags: ['func', 'expo'],
      chain: ["y = b^x: starts slow, explodes", "Passes through (0, 1)", "Never touches the x-axis", "Log is the mirror image", "Passes through (1, 0)"],
      blurb: 'Two curves that are secretly each other\'s reflection. One rockets upward like a rumor, the other crawls like the apology.',
      detail: `Okay, so meet the twins. Same family, opposite personalities.

<strong>Exponential y = b^x</strong> (b &gt; 1), the rumor that goes viral:
• Always positive, never reaches 0 (the x-axis is a <strong>horizontal asymptote</strong> on the left, an invisible wall it hugs but never touches).
• Passes through <strong>(0, 1)</strong>, because b^0 = 1.
• Slow at first, then rockets. y = 2^x: 1, 2, 4, 8, 16, 32... Nobody notices, nobody notices, then BOOM.
• For 0 &lt; b &lt; 1 it is <strong>decay</strong>: starts high, falls toward 0.

<strong>Logarithm y = log_b(x)</strong>, the one that asks "how many times did we multiply?":
• Defined only for x &gt; 0. The y-axis is a <strong>vertical asymptote</strong>.
• Passes through <strong>(1, 0)</strong> and (b, 1).
• Rises, but slower and slower, like it is losing energy. log2: x = 1, 2, 4, 8 gives y = 0, 1, 2, 3.

Plot twist: they are <strong>inverses</strong>. Reflect one across the line y = x and you get the other. That is why 2^x and log2(x) are mirror twins.

Spot the growth rate: for y = e^(rt), the slope at any point is r times y. Bigger y means steeper, the snowball feature. The richer the curve gets, the faster it gets richer.

Reading real curves:
• A bacterial growth plot: flat (lag), steep (exponential), flat again (saturation, called a logistic or S-curve).
• Drug concentration in blood: exponential decay after a dose.
• A capacitor charging: V = V0 (1 - e^(-t/tau)), a curve that rises quickly and levels off, circuits being dramatic about it.

Transformations apply too: y = 2^(x - 3) + 1 is the standard curve moved right 3 and up 1, with its asymptote at y = 1.

The race for large x: log x grows slower than any power x^n, which grows slower than any exponential b^x. That ordering explains why exponential algorithms are hopeless and logarithmic ones are fast.`,
      memory: 'Exponential: "slow, slow, BOOM". Log: "BOOM, slow, slower". They are mirror twins across y = x.',
      shortcut: 'Two anchor points per curve: exponentials pass (0, 1), logs pass (1, 0). Sketch those plus the asymptote, and you have the picture.',
      examTip: 'Exponentials have a horizontal asymptote, logs have a vertical one. Mixing them up is the exam\'s favorite trap.',
      facts: ["2^x passes (0, 1)", "log passes (1, 0)", "Exp: horizontal asymptote", "Log: vertical asymptote at x = 0", "Inverses mirror over y = x", "Growth order: log < power < exponential"]
    },
    {
      id: 'rational-reading-graphs', title: 'Rational Functions and Reading Any Graph', tags: ['func'],
      chain: ["Fraction of polynomials", "Zero in the bottom = trouble", "Vertical asymptote or hole", "Horizontal asymptote at the ends", "Read intercepts and symmetry"],
      blurb: 'Functions with a fraction in them, which means invisible walls (asymptotes). Plus a checklist to read any graph in 30 seconds flat.',
      detail: `Okay, so a <strong>rational function</strong> is a polynomial divided by a polynomial. Example: f(x) = 1 / (x - 2). And fractions have one big rule: do NOT let the bottom be zero. Math will make you pay.

• Where the denominator is 0, the function blows up: <strong>vertical asymptote</strong> at x = 2. An invisible wall the curve screams toward and never crosses.
• Plot twist: if the same factor is also on top, you get a <strong>hole</strong> instead. (x^2 - 4) / (x - 2) = x + 2 with a missing point at x = 2. A pothole, not a wall.
• Far left and right: <strong>horizontal asymptote</strong>, where the curve settles down.
  • Degree top &lt; degree bottom: y = 0.
  • Equal degrees: y = ratio of leading coefficients (3x^2 / 2x^2 gives y = 1.5).
  • Top bigger: no horizontal asymptote (slants or grows).

Examples in nature:
• Michaelis-Menten enzyme speed: v = Vmax S / (Km + S). Rises, then flattens at Vmax (horizontal asymptote). The enzymes are maxed out and can work no faster.
• Inverse relationships like y = k / x: gas pressure vs volume. Squeeze one, the other pops up.

<strong>30-second graph reading checklist</strong>, aka how to size up any graph:
1. <strong>Intercepts</strong>: where it crosses the axes.
2. <strong>Increasing or decreasing</strong> where?
3. <strong>Max/min points</strong> (peaks, valleys).
4. <strong>Asymptotes</strong> (walls it never crosses).
5. <strong>End behavior</strong>: what happens far left and right?
6. <strong>Symmetry</strong>: even functions are mirror images over the y-axis (f(-x) = f(x), like x^2, cos x). Odd functions have point symmetry about the origin (f(-x) = -f(x), like x^3, sin x).
7. <strong>Domain and range</strong>: which x and y values appear.

Also: the slope tells the rate, the area tells the total.

For data plots, read the axes first: units, scale (linear or log), and where the axis starts. Plenty of misleading charts just chop off the y-axis to make a tiny change look like a scandal.`,
      memory: 'An asymptote is an invisible wall the curve approaches but never touches. A hole is a missing pixel, a pothole in the road.',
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
      blurb: 'Trigonometry started as a way to spy on what you cannot reach, like the height of a tower or the distance to a ship. Measuring from a safe distance, the original stalker move.',
      detail: `Okay, so in a right triangle, pick an angle and call it theta. Now name the sides by their relationship to it: <strong>opposite</strong> (across from theta), <strong>adjacent</strong> (next to it), <strong>hypotenuse</strong> (the longest, across from the right angle, always the diva).

<strong>SOH CAH TOA</strong>, the three ratios you will use forever:
• sin(theta) = Opposite / Hypotenuse
• cos(theta) = Adjacent / Hypotenuse
• tan(theta) = Opposite / Adjacent

Example: the 3-4-5 triangle (hypotenuse 5). The angle opposite the side 3: sin = 3/5 = 0.6, so theta = arcsin(0.6) = <strong>36.87 degrees</strong>.

<strong>Pythagoras</strong> is the old gossip in the corner: a^2 + b^2 = c^2. 3^2 + 4^2 = 25 = 5^2.

Real use: a 4 m ladder leans at 70 degrees to the ground. How high does it reach? Height = 4 x sin(70) = 4 x 0.940 = <strong>3.76 m</strong>. How far is the base from the wall? 4 x cos(70) = 1.37 m.

Angle of elevation, the stalker move: you stand 50 m from a tree and look up at 35 degrees. Height = 50 x tan(35) = 50 x 0.700 = <strong>35 m</strong>. You never touched the tree. Wild.

Inverse functions (arcsin, arccos, arctan, written sin^-1 etc.) run the movie backwards: give them a ratio and they hand back the angle.

Special triangles (exact values, no calculator needed):
• 45-45-90: sides 1, 1, sqrt(2). sin 45 = cos 45 = sqrt(2)/2 = 0.707.
• 30-60-90: sides 1, sqrt(3), 2. sin 30 = 1/2, cos 30 = sqrt(3)/2 = 0.866.

Physics neighbor: splitting a force or velocity into x and y components uses exactly this. Fx = F cos(theta), Fy = F sin(theta). Same gossip, different cast.`,
      memory: 'SOH CAH TOA: Sine = Opposite over Hypotenuse, Cosine = Adjacent over Hypotenuse, Tangent = Opposite over Adjacent. Chant it like a bad pop song.',
      shortcut: 'Small-angle shortcut: for angles under about 10 degrees (in radians), sin(x) is about x and tan(x) is about x. 5 degrees = 0.0873 rad, sin 5 degrees = 0.0872.',
      examTip: 'Check your calculator mode! Degrees versus radians is the most common reason a trig answer looks absurd. The calculator is not wrong, you are in the wrong mode.',
      facts: ["SOH CAH TOA", "3-4-5 triangle", "sin 30 = 0.5", "sin 45 = 0.707", "cos 30 = 0.866", "Small angle: sin x is about x"]
    },
    {
      id: 'unit-circle-radians', title: 'The Unit Circle and Radians', tags: ['trig'],
      chain: ["Circle of radius 1", "Angle is the arc length", "Point = (cos, sin)", "2 pi radians = full turn", "Signs by quadrant"],
      blurb: 'Pull trig out of triangles and drop it on a circle. Now it works for any angle, and sine and cosine turn into smooth, repeating waves.',
      detail: `Okay, so triangles had a limit: angles bigger than 90 degrees made no sense. Enter the <strong>unit circle</strong>, radius 1, centered at the origin. For an angle theta from the positive x-axis, the point on the circle is <strong>(cos theta, sin theta)</strong>. That is the real definition. It works for angles of any size, even negative ones. Triangles were just the trailer.

<strong>Radians</strong>: angle = arc length / radius. A full circle = <strong>2 pi</strong> radians = 360 degrees.
• 180 degrees = pi. 90 = pi/2. 60 = pi/3. 45 = pi/4. 30 = pi/6.
• 1 radian = about 57.3 degrees.
• Convert: degrees x pi / 180 = radians.

Key values, the cast list:
| angle | sin | cos |
| 0 | 0 | 1 |
| 30 (pi/6) | 1/2 | sqrt(3)/2 |
| 45 (pi/4) | sqrt(2)/2 | sqrt(2)/2 |
| 60 (pi/3) | sqrt(3)/2 | 1/2 |
| 90 (pi/2) | 1 | 0 |

Signs by quadrant (ASTC, "All Students Take Calculus"): Q1 all positive, Q2 only sin, Q3 only tan, Q4 only cos. Each quadrant has a different mood.

<strong>Pythagoras sneaks in again</strong>: x^2 + y^2 = 1 on the circle gives <strong>sin^2 + cos^2 = 1</strong>. He really does show up everywhere.

Why radians? Because they make calculus clean: the derivative of sin(x) is cos(x) only if x is in radians. Degrees are an arbitrary human choice (blame the Babylonians). Also, arc length = r x theta, and angular speed omega in rad/s links directly to frequency: omega = 2 pi f.

It is periodic: adding 2 pi (a full turn) lands you right back at the same spot, so sin(x + 2pi) = sin(x). That is why waves repeat. Walk in a circle long enough and you are always back where the gossip started.`,
      memory: 'Hand trick for the 0 to 90 values: sin goes sqrt(0)/2, sqrt(1)/2, sqrt(2)/2, sqrt(3)/2, sqrt(4)/2 = 0, 1/2, 0.707, 0.866, 1. Cosine runs the same list backwards.',
      shortcut: 'Memorize ONE triangle row: sin of 0, 30, 45, 60, 90 = 0, 1/2, 0.707, 0.866, 1. Cosine is the same list reversed.',
      examTip: 'Radians are not "weird degrees". They are the natural unit, where 1 radian means the arc length equals the radius.',
      facts: ["2 pi rad = 360 degrees", "Point = (cos, sin)", "sin^2 + cos^2 = 1", "30 degrees = pi/6", "1 rad = 57.3 degrees", "omega = 2 pi f"]
    },
    {
      id: 'sine-waves-trig', title: 'Sine Waves and Trig Graphs', tags: ['trig', 'func'],
      chain: ["Sine graph = height on the circle", "Repeats every 2 pi", "y = A sin(B x + C) + D", "A: height, B: speed", "Models every wave"],
      blurb: 'Walk around a circle and plot your height over time: boom, a sine wave. Sound, light, AC power and brainwaves are all this one curve in different outfits.',
      detail: `Okay, so plot sin(x) against x and you get a smooth wave swinging from -1 to 1, repeating every 2 pi. Cosine is the exact same wave, just shifted left by pi/2. Same person, different start time.

<strong>General form: y = A sin(B x + C) + D</strong>. Four dials, one wave:
• <strong>A</strong> = amplitude (height from middle to peak). The volume knob.
• <strong>Period</strong> = 2 pi / B. Bigger B, faster wave.
• <strong>C / B</strong> = phase shift (how far it slides). Who showed up late.
• <strong>D</strong> = vertical shift (the middle line).

In time form: <strong>y = A sin(2 pi f t + phi)</strong>, with frequency f in Hz, period T = 1 / f.

Examples:
• Mains AC: 230 V RMS means peak = 230 x 1.414 = <strong>325 V</strong>. V(t) = 325 sin(2 pi x 50 t). Period 20 ms. The wall outlet is quietly a sine wave.
• EEG alpha: 10 Hz, 20 microvolt peak: 20 sin(2 pi x 10 t). Period 100 ms. Your relaxed brain, humming.
• Concert A: 440 Hz.

<strong>RMS</strong> = peak / sqrt(2) = 0.707 x peak. It is the "effective" value, the DC voltage that gives the same heating. Fair comparison for a wave that keeps changing its mind.

<strong>Adding sines</strong>: two waves of the same frequency but different phases add to another sine. Two slightly different frequencies make <strong>beats</strong>, that wah-wah sound of two guitar strings nearly in tune.

<strong>Tangent graph</strong>: repeats every pi, with vertical asymptotes where cos = 0 (at 90 degrees). Cos is in the denominator, so tan screams there.

The Fourier idea (coming up in Physics): ANY repeating wave is a sum of sines. So these simple curves are the alphabet of all signals, and filters in electronics tune in or out the frequency you want.

Check a graph's formula in 4 questions: how tall (A), how long a cycle (period), where does it start (phase), where is its middle (D)?`,
      memory: 'A = how tall, B = how fast, C = where it starts, D = where its middle is. Four dials on one wave, like a tiny mixing board.',
      shortcut: 'Peak = RMS x 1.414. So a "12 V AC" supply peaks at about 17 V. Quick, and it saves components from being under-rated.',
      examTip: 'Period = 2 pi / B. Frequency = B / (2 pi). Do not forget the 2 pi when converting radians per second to Hz.',
      facts: ["Period = 2 pi / B", "y = A sin(2 pi f t + phi)", "RMS = peak / sqrt(2)", "230 V RMS peaks at 325 V", "Alpha: 10 Hz = 100 ms period", "Fourier: waves are sums of sines"]
    },
    {
      id: 'identities-laws', title: 'Identities and the Laws of Sines and Cosines', tags: ['trig'],
      chain: ["sin^2 + cos^2 = 1", "Angle-sum formulas", "Double angle", "Law of sines", "Law of cosines for any triangle"],
      blurb: 'The shortcuts that let you simplify messy trig and finally solve triangles that are not right-angled. The gossip rules for the non-90-degree crowd.',
      detail: `<strong>Core identities</strong>, the rules that are always true, no matter what:
• <strong>sin^2(x) + cos^2(x) = 1</strong> (the workhorse, straight from Pythagoras, who again).
• tan x = sin x / cos x.
• <strong>Double angle</strong>: sin(2x) = 2 sin x cos x. cos(2x) = cos^2 x - sin^2 x = 1 - 2 sin^2 x.
• <strong>Angle sum</strong>: sin(a + b) = sin a cos b + cos a sin b. cos(a + b) = cos a cos b - sin a sin b.

Okay, so why care? Because multiplying two sine waves gives sums and differences of frequencies. sin a sin b = [cos(a - b) - cos(a + b)] / 2. This is the heart of <strong>radio mixing</strong>, and also why a nonlinear effect creates beat tones. Two frequencies walk in, two new ones walk out. The juicy part of every radio.

Power form: sin^2 x = (1 - cos 2x) / 2. That means the power of a sine wave has an average of 1/2, which is the secret reason RMS = peak / sqrt 2. Neighbor link, right back to the last card.

<strong>For any triangle</strong> (sides a, b, c opposite angles A, B, C), no right angle required:
• <strong>Law of sines</strong>: a / sin A = b / sin B = c / sin C. Use it when you know an angle and its opposite side.
• <strong>Law of cosines</strong>: <strong>c^2 = a^2 + b^2 - 2ab cos C</strong>. Pythagoras with a correction. If C = 90 degrees, cos C = 0 and the correction vanishes, leaving plain Pythagoras.

Example: two sides 5 and 7 with the angle 60 degrees between them. Third side: c^2 = 25 + 49 - 2(5)(7)(0.5) = 39, so c = <strong>6.24</strong>.

Where it shows up: surveying and GPS (trilateration), navigation, physics (adding forces at angles, interference), 3D graphics. Basically anything that needs to find who is where.

Triangle area (two sides and the included angle): (1/2) a b sin C. For the triangle above: 0.5 x 5 x 7 x 0.866 = 15.2.`,
      memory: 'The law of cosines is Pythagoras wearing a "correction coat". When the angle is 90 degrees, the coat is zero and he walks in naked and proud.',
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
      blurb: 'Okay, so a vector is an arrow, or just a list of numbers wearing a trench coat. The dot product is the gossip meter that tells you how much two arrows agree, and plot twist, it quietly runs recommendation engines and EEG classifiers.',
      detail: `Okay, so a <strong>vector</strong> is an arrow with a direction and a size. In coordinates: v = (3, 4). Its length (magnitude) is <strong>|v| = sqrt(3^2 + 4^2) = 5</strong>. Pythagoras says hi.

Adding is easy, they just gossip component by component: (1, 2) + (3, 4) = (4, 6). Scaling is volume control: 2 x (1, 2) = (2, 4).

Now the juicy part. The <strong>dot product</strong> is the "do these two agree?" score: <strong>a . b = a1 b1 + a2 b2 + ... = |a| |b| cos(theta)</strong>.
• a = (1, 2, 3), b = (4, -5, 6): 4 - 10 + 18 = <strong>12</strong>.
• Dot = 0 means <strong>perpendicular</strong> (orthogonal). They have nothing to say to each other.
• Large positive = pointing the same way, best friends. Negative = opposing, mortal enemies.
• Angle: cos(theta) = (a . b) / (|a| |b|).

<strong>Cosine similarity</strong> is just cos(theta). Used to compare documents, genes, and any list of features: 1 = identical direction (twins), 0 = unrelated (strangers), -1 = opposite (rivals).

<strong>Cross product</strong> (3D) is the dramatic one: a x b is a brand new vector standing perpendicular to both, with size |a||b| sin(theta) (the area of the parallelogram they span). Magnetic force F = q v x B and torque = r x F both use it.

<strong>Projection</strong> is "how much of a points along b", the shadow of a on b = (a . b / |b|^2) b.

Where the tea gets spilled:
• Physics: work = F . d (force dotted with displacement).
• <strong>EEG/BCI</strong>: a linear classifier computes w . x + b, which is literally a dot product between a weight vector and a feature vector. Brain reading is agreement scoring.
• Machine learning: all features are vectors, and "distance" between two samples is |a - b|.
• Graphics: lighting uses the dot of the surface normal and the light direction. Facing the light? Big dot, bright pixel.

Normalize a vector: divide by its length to get a unit vector (length 1). Same direction, zero drama about size.`,
      memory: 'Dot product = the "agreement score" between two gossips. Same direction: big and positive. Perpendicular: zero, they ignore each other. Opposite: negative, total feud.',
      shortcut: 'Two vectors are perpendicular exactly when the dot product is 0. (2, 3) and (-3, 2): -6 + 6 = 0. Instant check, no angles, no calculator, no drama.',
      examTip: 'The dot product gives a NUMBER. The cross product gives a VECTOR (and only exists in 3D in the simple form). Mix those up and the examiner gets a very good story.',
      facts: ["|v| = sqrt(sum of squares)", "a.b = sum of products", "a.b = |a||b|cos(theta)", "Dot = 0: perpendicular", "Cosine similarity compares direction", "Cross is perpendicular to both"]
    },
    {
      id: 'matrix-basics', title: 'Matrices and Multiplication', tags: ['linalg'],
      chain: ["Matrix = grid of numbers", "Size: rows x columns", "Add same-size matrices", "Multiply rows by columns", "Order matters (AB is not BA)"],
      blurb: 'Okay, so a matrix is a spreadsheet with superpowers: it can twist, stretch and flip space itself. Learn to multiply them and you unlock graphics, neural networks and circuit solvers in one go.',
      detail: `A <strong>matrix</strong> is a rectangular grid of numbers. A 2 x 3 matrix has 2 rows and 3 columns. Rows first, columns second, always. (Yes, it is the rule everyone forgets.)

<strong>Add/subtract</strong>: same size only, entry by entry. <strong>Scalar multiply</strong>: multiply every entry by the same number.

<strong>Matrix multiplication</strong> is where the drama starts: (m x n) times (n x p) gives (m x p). Each entry = <strong>row of A dot column of B</strong>. The inner sizes must match, or the marriage is off.

Example:
A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]
• Top-left: 1x5 + 2x7 = 19. Top-right: 1x6 + 2x8 = 22.
• Bottom-left: 3x5 + 4x7 = 43. Bottom-right: 3x6 + 4x8 = 50.
• AB = <strong>[[19, 22], [43, 50]]</strong>.

Plot twist: it is not commutative. BA = [[23, 34], [31, 46]]. Totally different! Order matters, like putting on socks then shoes. Reverse it and you look ridiculous.

<strong>Identity matrix I</strong>: ones on the diagonal, zeros elsewhere. The "do nothing" matrix. AI = A.

<strong>Transpose</strong> (A^T): flip over the diagonal. Rows become columns, columns become rows.

<strong>Systems of equations as matrices</strong>: x + y = 10 and x - y = 2 become [[1, 1], [1, -1]] times (x, y) = (10, 2). Written A x = b. Same gossip, tidier notebook.

Why everyone cares about matrices:
• A matrix transforms vectors: rotation, scaling, shear. Rotating by angle theta: [[cos, -sin], [sin, cos]].
• Neural networks are layers and layers of matrix multiplications.
• An image is a matrix of pixels. An EEG recording is a matrix (channels x time samples).
• Spatial filters (CAR, CSP in the Neuro course) are just matrices applied to the channel data.
• Cost: multiplying two n x n matrices takes about n^3 steps. GPUs are built for exactly this, which is why your graphics card is secretly a matrix-multiplying monster.`,
      memory: 'Row times column, always. Go across the first, down the second, like walking into a party and straight down the buffet. Size check: (m x n)(n x p), the middle numbers must match and vanish.',
      shortcut: 'Before multiplying, check sizes. If the inner dimensions do not match, the product does not exist. It saves you from doing a pile of useless work.',
      examTip: 'AB is generally NOT equal to BA. Never swap the order unless you have checked. Matrices are drama queens about who goes first.',
      facts: ["(m x n)(n x p) = (m x p)", "Row dot column", "AB is not BA", "Identity: AI = A", "Transpose flips rows and columns", "EEG data = channels x time"]
    },
    {
      id: 'determinants-inverses', title: 'Determinants and Inverses', tags: ['linalg'],
      chain: ["Determinant = scale factor", "2x2: ad - bc", "Zero determinant: squashed flat", "Inverse undoes the matrix", "Solve Ax = b with A^-1"],
      blurb: 'The determinant is the tea on whether a matrix keeps its information or crushes it flat. The inverse is the undo button, but only if the matrix has not been flattened.',
      detail: `<strong>Determinant of a 2x2</strong>: for [[a, b], [c, d]], <strong>det = ad - bc</strong>. Cross-multiply, subtract, done.
• [[2, 1], [5, 3]]: det = 6 - 5 = <strong>1</strong>.

Here is what it actually means: the determinant is the <strong>area scale factor</strong> of the transformation (volume in 3D). A det of 3 triples every area. A negative det flips orientation, like a mirror. And <strong>det = 0</strong> is the scandal: the matrix flattens space onto a line, information is lost, and no inverse exists. That matrix is called <strong>singular</strong>. Once you pancake something, nobody can un-pancake it.

<strong>Inverse of a 2x2</strong>: <strong>A^-1 = (1 / det) x [[d, -b], [-c, a]]</strong>.
• For [[2, 1], [5, 3]]: A^-1 = [[3, -1], [-5, 2]].
• Check: A x A^-1 = [[6 - 5, -2 + 2], [15 - 15, -5 + 6]] = I. Undo button confirmed.

<strong>Solving a system</strong>: A x = b gives x = A^-1 b.
• x + 2y = 5, 3x + 4y = 11: A = [[1, 2], [3, 4]], det = -2, A^-1 = [[-2, 1], [1.5, -0.5]]. x = A^-1 (5, 11) = (-10 + 11, 7.5 - 5.5) = <strong>(1, 2)</strong>.

For large systems, computers do not even bother forming the inverse. They use <strong>Gaussian elimination</strong> (row reduction), which is the same elimination you did in the Systems section, just organized like a pro.

Singular matrices happen when equations are redundant (the same line twice) or contradictory (parallel lines that never meet). In data analysis, nearly-singular matrices (columns that are almost copies of each other) make results wobbly and unstable. Example: two EEG electrodes picking up nearly identical signals, basically gossiping the same story.

Properties: det(AB) = det(A) det(B). (AB)^-1 = B^-1 A^-1. Order reverses, like undoing socks then shoes: shoes come off first.`,
      memory: 'Det = how much the matrix stretches area. Zero = it squashes the whole plane into a line, a pancake, and nobody can unflatten a pancake.',
      shortcut: 'For a 2x2, swap the diagonal, negate the other two, divide by the determinant. 10 seconds to a full inverse. Swap, flip, divide, gossip over.',
      examTip: 'No inverse when the determinant is 0. Always compute it first. It tells you if the system has a unique solution before you waste your whole exam on it.',
      facts: ["det = ad - bc", "det 0: singular, no inverse", "2x2 inverse: swap, negate, divide", "A x = b gives x = A^-1 b", "(AB)^-1 = B^-1 A^-1", "det(AB) = det A x det B"]
    },
    {
      id: 'eigen-intuition', title: 'Eigenvectors: The Directions That Survive', tags: ['linalg'],
      chain: ["Matrix transforms vectors", "Most change direction", "Eigenvectors only get stretched", "Stretch factor = eigenvalue", "PCA finds the biggest ones"],
      blurb: 'Okay, so when a matrix shoves arrows around, most of them get twisted into a new direction. But a rare few stay loyal and only get longer or shorter. Those are the eigenvectors, the hidden skeleton of the matrix.',
      detail: `Apply a matrix A to a vector v. Usually v spins off in a new direction. But for special vectors, plot twist:
<strong>A v = lambda v</strong>
The vector is only <strong>scaled</strong> by lambda (the <strong>eigenvalue</strong>). It keeps its direction, no matter how hard the matrix pushes. That vector is an <strong>eigenvector</strong>. Loyal to the end.

Simple example: A = [[2, 0], [0, 3]]. Vector (1, 0) becomes (2, 0): eigenvalue 2. Vector (0, 1) becomes (0, 3): eigenvalue 3.

Finding them: solve <strong>det(A - lambda I) = 0</strong>.
• A = [[2, 1], [1, 2]]: (2 - l)^2 - 1 = 0, so l = 1 or l = 3. Eigenvectors: (1, -1) for 1 and (1, 1) for 3.

Why it matters (the reasons people actually care):
• <strong>PCA</strong> (principal component analysis): the eigenvectors of a data covariance matrix point along the directions with the most variance. The biggest eigenvalue = the most important direction, the loudest gossip in the room. Used to compress data and visualize high-dimensional datasets, like thousands of gene expression values.
• <strong>EEG/BCI</strong>: CSP spatial filters (Neuro course) come from an eigenvalue problem. ICA and noise removal use similar ideas.
• <strong>Stability</strong>: a system dx/dt = A x is stable if all eigenvalues have negative real parts. The same reasoning tells you whether a gene circuit settles down or keeps oscillating.
• <strong>Google PageRank</strong>: the dominant eigenvector of the web's link matrix. Yes, Google's whole fame is one eigenvector.
• <strong>Markov chains</strong>: long-run probabilities are the eigenvector with eigenvalue 1.
• Vibrations: the eigenvalues give a structure's natural frequencies (resonance). That is how a singer shatters a glass.

You will rarely compute these by hand. You will often interpret them: "the first component explains 60% of the variance."`,
      memory: 'Eigenvector = the loyal arrow that keeps pointing the same way no matter how the matrix pushes. Eigenvalue = how much it gets stretched while staying loyal.',
      shortcut: 'For a 2x2, the eigenvalues add up to the TRACE (a + d) and multiply to the DETERMINANT. For [[2,1],[1,2]]: sum 4, product 3, so 1 and 3. Free answer, no equation.',
      examTip: 'In PCA, big eigenvalue = lots of variance = important direction. The ratio of an eigenvalue to the total tells you how much of the story that direction holds.',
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
      blurb: 'Okay, so what is your speed at exactly one instant? You cannot divide zero distance by zero time, the universe says no. So we sneak up on it, tiptoe style. That sneaking is a limit.',
      detail: `A speedometer shows your speed <em>right now</em>, but speed = distance / time needs a stretch of time. Awkward. Calculus solves this with a sneaky move: take shorter and shorter intervals and watch what the average speed approaches.

<strong>Example</strong>: a ball drops, distance d = 5 t^2 (meters, rough).
• Average speed from t = 1 to t = 2: (20 - 5) / 1 = 15 m/s.
• From 1 to 1.1: (6.05 - 5) / 0.1 = 10.5 m/s.
• From 1 to 1.01: (5.1005 - 5) / 0.01 = 10.05 m/s.
• It is creeping toward <strong>10 m/s</strong> at t = 1. That number is the instantaneous speed.

A <strong>limit</strong> is the value a function is heading toward as the input approaches some point: lim (x to a) f(x) = L. It cares about the destination, not whether you actually arrive.

Classic: (x^2 - 1) / (x - 1) at x = 1 gives 0/0 (undefined, the calculator faints!). But plot twist, factor it: (x - 1)(x + 1) / (x - 1) = x + 1, so as x approaches 1 the value approaches <strong>2</strong>. The hole is at x = 1, but the limit exists and is totally fine.

The <strong>derivative</strong> is just this tiptoe idea made official: <strong>f'(x) = lim (h to 0) of [f(x + h) - f(x)] / h</strong>.

Geometric picture: the average rate is the slope of a line cutting the curve at two points (a <strong>secant</strong>). Slide the second point closer and closer and the secant becomes the <strong>tangent</strong>, kissing the curve at one point. The derivative is the tangent's slope.

The tea: Newton and Leibniz invented this (separately) in the late 1600s, and a long, bitter priority feud followed. Academic drama is ancient.

Where it matters: velocity from position, current from charge (I = dQ/dt), growth rate from population, reaction rate from concentration.`,
      memory: 'Limit = zooming into a curve until it looks like a straight line. The slope of that line is the instant rate. Zoom in on any gossip and it gets simple.',
      shortcut: 'For polynomials you almost never need the limit definition. Learn the power rule (next card) and use limits only to understand why it works.',
      examTip: 'A limit cares about where the function is HEADING, not what happens exactly at the point. A hole can exist and the limit can still be fine.',
      facts: ["Limit = value approached", "Derivative = limit of slopes", "Secant becomes tangent", "(x^2-1)/(x-1) to 2 at x = 1", "Newton and Leibniz", "I = dQ/dt"]
    },
    {
      id: 'derivatives', title: 'Derivatives and the Power Rule', tags: ['calc'],
      chain: ["Derivative = slope function", "Power rule: n x^(n-1)", "Sum and constant rules", "Product and chain rules", "Common derivatives to memorize"],
      blurb: 'Okay, so five rules turn "find the slope of any curve" from a scary limit into a quick mechanical step. Learn the rules, skip the pain.',
      detail: `The derivative f'(x) (or dy/dx) gives the slope at each point. Think of it as a slope-reporting gossip standing at every spot on the curve.

<strong>The rules</strong>
• <strong>Power rule</strong>: d/dx x^n = <strong>n x^(n-1)</strong>. x^3 becomes 3x^2. x becomes 1. A constant becomes 0 (constants are boring and flat).
• <strong>Constant multiple</strong>: d/dx (c f) = c f'. So 5x^2 becomes 10x.
• <strong>Sum</strong>: differentiate each term separately. x^3 + 4x - 7 becomes 3x^2 + 4.
• <strong>Product rule</strong>: (fg)' = f'g + fg'. Each one gets its turn in the spotlight.
• <strong>Chain rule</strong>: (f(g(x)))' = f'(g(x)) x g'(x). Differentiate the outside, then multiply by the derivative of the inside. (x^2 + 1)^3 becomes 3(x^2 + 1)^2 x 2x. Like an onion, peel layer by layer.

<strong>Must-know derivatives</strong>
• e^x becomes e^x (the only function that is its own slope, the ultimate narcissist).
• ln x becomes 1/x.
• sin x becomes cos x. cos x becomes -sin x (in radians!).
• e^(kx) becomes k e^(kx).

Interpretation, the juicy bit:
• Position x(t): derivative = velocity, second derivative = acceleration.
• f'(x) &gt; 0: function increasing. f'(x) &lt; 0: decreasing. f'(x) = 0: flat spot (peak, valley, or pause).

Example: position x(t) = 5t^2 gives v = 10t, a = 10 (matches earlier: speed 10 at t = 1).

Check exponentials: V(t) = V0 e^(-t/tau) (a discharging capacitor). dV/dt = -(V0/tau) e^(-t/tau) = -V / tau. The rate of fall is proportional to V. That is the definition of exponential decay: the more you have, the faster you lose it.

Concavity: the second derivative tells if the curve bends up (f'' &gt; 0, a smile) or down (f'' &lt; 0, a frown).`,
      memory: 'Power rule in plain words: bring the power down in front like a trophy, then lower the power by one. x^5 becomes 5x^4.',
      shortcut: 'For e^(kx), the derivative is k times itself. The sign of k tells you growth or decay. That one fact solves most rate problems in biology and electronics.',
      examTip: 'Do not forget the chain rule: the derivative of sin(3x) is 3 cos(3x), not cos(3x). The inside matters, and it will absolutely take points from you if you ignore it.',
      facts: ["d/dx x^n = n x^(n-1)", "d/dx e^x = e^x", "d/dx sin x = cos x", "d/dx ln x = 1/x", "Product rule: f'g + fg'", "f' = 0: flat spot"]
    },
    {
      id: 'optimization', title: 'Optimization: Finding the Best', tags: ['calc'],
      chain: ["Write a formula for what you want", "Take the derivative", "Set it to zero", "Check max or min", "Use the answer"],
      blurb: 'Okay, so cheapest, fastest, biggest, strongest: everybody wants the best. The tea is that at the very best point the slope is zero, so the derivative tells you exactly where to look.',
      detail: `At a peak or valley of a smooth curve, the slope is <strong>zero</strong>. The ground goes flat for a split second. So to find a maximum or minimum: set <strong>f'(x) = 0</strong> and solve.

<strong>Recipe</strong>
1. Write what you want to optimize as a function of ONE variable.
2. Differentiate. Set to 0. Solve.
3. Check it is a max or min (second derivative, or test points nearby, or compare with the endpoints).
4. Answer the original question with units.

<strong>Example: the fence.</strong> 100 m of fencing, make a rectangle of biggest area.
• Sides x and y: 2x + 2y = 100, so y = 50 - x.
• Area A = x(50 - x) = 50x - x^2.
• A' = 50 - 2x = 0, so x = 25. Then y = 25.
• Max area = 25 x 25 = <strong>625 m^2</strong>. Plot twist: a square wins.

<strong>Example: a can.</strong> Minimizing material for a fixed volume gives height = diameter. That is why soup cans look roughly like that. The soup company did the calculus.

<strong>Check with second derivative</strong>: A'' = -2 &lt; 0, a frown, so it is a maximum.

Beyond geometry, this is everywhere:
• <strong>Machine learning</strong> trains by minimizing an error function. <strong>Gradient descent</strong>: repeatedly step downhill along the slope, like a blindfolded hiker feeling for the valley. Every neural network, every BCI classifier fit, uses this idea.
• Business: maximize profit, minimize cost.
• Nature: light takes the path of least time (Fermat's principle) and that gives Snell's law. Even light is lazy and optimizing.
• Fitting a line to data: <strong>least squares</strong> sets the derivative of the total squared error to zero.

Warning: f' = 0 can also mean a flat inflection point (like x^3 at 0), a fake-out that looks like a peak but is not. So check.`,
      memory: 'Top of a hill: the ground is flat for an instant. Flat means slope zero, so derivative zero. That is the whole trick, the entire gossip.',
      shortcut: 'Rectangle with fixed perimeter: a square gives the biggest area. Fixed area: a square gives the smallest perimeter. Many "best shape" answers are the symmetric one.',
      examTip: 'Do not forget the constraint. You need ONE variable before differentiating, so use the constraint to eliminate the other.',
      facts: ["Set f'(x) = 0", "f'' < 0: maximum", "100 m fence: 25 x 25 = 625 m^2", "Gradient descent trains models", "Least squares: derivative zero", "Check endpoints"]
    },
    {
      id: 'integrals', title: 'Integrals: Adding Up Slices', tags: ['calc'],
      chain: ["Chop area into thin strips", "Add them up", "Integral = area under the curve", "Reverse of derivative", "Total from rate"],
      blurb: 'Okay, so the derivative takes a total and gives you the rate. The integral is its twin going the other way: add up all the little bits of a rate to rebuild the total. Rival siblings that undo each other.',
      detail: `Imagine the area under a curve cut into thin vertical strips, like slicing a loaf of bread. Add the slices up: that is the <strong>definite integral</strong>, written <strong>integral from a to b of f(x) dx</strong>.

<strong>Fundamental Theorem of Calculus</strong> (the big reveal): if F is an <strong>antiderivative</strong> (F' = f), then
<strong>integral from a to b of f(x) dx = F(b) - F(a)</strong>.

So integrating is just undoing differentiating. Derivative and integral are secretly the same couple.

<strong>Power rule backwards</strong>: integral of x^n = <strong>x^(n+1) / (n+1)</strong> (+ C), for n not equal to -1.
• Integral of x^2 = x^3 / 3.
• Area under y = x^2 from 0 to 3: 27/3 - 0 = <strong>9</strong>.

Other antiderivatives:
• Integral of e^x = e^x. Integral of 1/x = ln|x|. Integral of cos x = sin x. Integral of sin x = -cos x.
• The "+ C" is an unknown constant for the indefinite version, because constants vanish when you differentiate. They leave no trace, so we have to guess they were there.

<strong>Physics meaning</strong>
• Area under a velocity-time graph = distance (matches the kinematics graphs).
• Area under force over distance = work.
• Area under power over time = energy (a battery's total energy is the integral of power).
• Area under a current-time curve = charge.

Example: a car speeds up with v = 2t (m/s). Distance in 5 s = integral of 2t dt = t^2 = 25 m.

<strong>Average value</strong> of f over [a, b] = (1 / (b - a)) x integral. RMS values are integrals in disguise.

<strong>Probability link</strong>: for the bell curve, probability is the AREA under it. 68% within 1 SD is an integral.

Numerical shortcut: when you cannot integrate by hand, computers add up trapezoids. A spreadsheet SUM of value x step is already an approximation. You have been doing calculus in Excel all along.`,
      memory: 'Derivative = zoom in to get the slope. Integral = zoom out and add up all the slices. They are opposites, like multiplication and division, and they gossip about each other constantly.',
      shortcut: 'Rough areas: split the region into rectangles and triangles, add them. On a v-t graph, triangle = (1/2) base x height. Great for quick sanity checks.',
      examTip: 'Area BELOW the axis counts as negative in a definite integral. Total area and net area are different questions, so read which one they ask.',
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
      blurb: 'Okay, so how many different DNA words exist, and how often does a short word show up in a genome purely by accident? Spoiler: way more than you would think. Genomes are full of coincidences.',
      detail: `DNA has 4 letters, so a word of length k has <strong>4^k</strong> possibilities. Each extra letter quadruples the options.
• 4^4 = 256. 4^6 = 4,096. 4^10 = 1,048,576. 4^12 = 16,777,216 (16.8 million). 4^20 = about 10^12.

Proteins use 20 amino acids: <strong>20^k</strong>. A 10-residue peptide has 20^10 = about 10^13 possibilities. A 100-residue protein: 20^100 = 10^130, which is way more than the atoms in the universe (about 10^80). Nature has barely sampled the menu.

<strong>Expected random matches</strong>: in a genome of length G, a specific word of length k (with random letters) shows up about <strong>G / 4^k</strong> times by pure chance.
• B. subtilis genome: G = 4.2 million (4.2 x 10^6).
• A 6-letter site (like a restriction enzyme site): 4.2e6 / 4096 = about <strong>1,000</strong> copies. That is why enzymes cut a genome into many pieces, the scissors find a target everywhere.
• A 12-letter site: 4.2e6 / 16.8e6 = about <strong>0.25</strong>. Likely unique, but not guaranteed.
• A 20-letter guide (like CRISPR targeting): 4.2e6 / 1.1e12 = 4 x 10^-6. Almost surely unique, which is why 20 letters is a good address length.

Real genomes are not random (some words are far more popular, genomes have favorites), but this is the right back-of-the-envelope.

Both strands count: a site can appear on either strand, so double the count for non-palindromic words.

Larger picture:
• Human genome: 3.2 billion letters. A random 16-mer: 3.2e9 / 4.3e9 = 0.75 expected copies. A 20-mer: about 0.003.
• <strong>k-mers</strong> (all words of length k) are the base for genome assembly and fast search tools.
• Information content: each DNA letter is 2 bits (log2 4). A genome of 4.2 Mb is 8.4 million bits, about 1 MB. Plot twist: a whole bacterium fits on a floppy disk.

Binomial link: the number of random matches in a genome follows the binomial distribution (many tries, tiny probability, so approximately Poisson with mean G / 4^k).`,
      memory: '4 letters, k positions: multiply 4 by itself k times. Every extra letter makes the word 4 times rarer, so the gossip gets 4 times more exclusive.',
      shortcut: 'Each extra base multiplies rarity by 4. For genome size G, you need a word of length k where 4^k is much larger than G. For 4 million, k = 12 gets you to about 17 million.',
      examTip: 'Expected matches is G / 4^k, not 1 / 4^k. A rare word in a big genome can still appear many times.',
      facts: ["4^k DNA words", "4^10 = 1,048,576", "20^k protein words", "Expected matches = G / 4^k", "12-mer in 4.2 Mb: 0.25", "DNA letter = 2 bits"]
    },
    {
      id: 'alignment-dp', title: 'Sequence Alignment and Dynamic Programming', tags: ['bio'],
      chain: ["Compare two sequences", "Score matches, mismatches, gaps", "Build a score table", "Each cell uses its neighbors", "Trace back the best path"],
      blurb: 'Okay, so how do you compare two DNA strings that are almost the same? Slide them around, score the gossip, and let a table do the thinking for you.',
      detail: `<strong>Alignment</strong> lines up two sequences to show where they match, where they differ, and where one of them has an insertion or deletion (a gap).

Scoring (simple example): <strong>match +1, mismatch -1, gap -2</strong>. Gaps cost the most, because skipping letters is suspicious.

Align GATTACA with GCATGCU? Let's do a smaller one: <strong>GAT</strong> vs <strong>GT</strong>.
• Option 1: GAT / G-T: G match (+1), A vs gap (-2), T match (+1) = <strong>0</strong>.
• Option 2: GAT / GT-: G match +1, A vs T mismatch -1, T vs gap -2 = -2.
Option 1 wins.

Brute-forcing all alignments explodes exponentially, a total disaster. Enter <strong>dynamic programming</strong> (Needleman-Wunsch for global, Smith-Waterman for local alignment), which fills a table:
• Row = letters of sequence 1, column = letters of sequence 2.
• Each cell = the best of: diagonal (match or mismatch), from above (gap), from left (gap).
• The bottom-right cell holds the best total score. Trace back to recover the alignment.
• Cost: about <strong>m x n</strong> steps. Two 1,000-letter sequences: a million cells, instant.

<strong>Edit distance (Levenshtein)</strong> is the same idea counting the fewest insertions, deletions and substitutions to turn one string into another. kitten to sitting: 3 edits. Spellcheckers use it to guess what you meant to type.

Real tools:
• <strong>BLAST</strong>: a fast heuristic that finds similar sequences in huge databases by using short seed words (k-mers) first. It skims the gossip headlines before reading the full story.
• Real scoring uses a <strong>substitution matrix</strong> (BLOSUM62 for proteins) where similar amino acids score better than random pairs.

Why it matters: similar sequences usually mean related function or ancestry. A gene that looks 90% identical to a known one probably does the same job. Family resemblance, but for genes.

Beyond biology: diff tools for code, plagiarism detection and spelling correction all use alignment-style tables.`,
      memory: 'Dynamic programming = solve small pieces once, store the answers in a table, and reuse them. No repeated work, no re-gossiping the same story twice.',
      shortcut: 'Fill a table cell by looking only at three neighbors (up, left, diagonal). The best of the three plus the move cost is your cell. No guessing.',
      examTip: 'Global alignment (Needleman-Wunsch) forces both full sequences to line up. Local (Smith-Waterman) finds the best matching region only. Pick by the question.',
      facts: ["Match +1, mismatch -1, gap -2 (example)", "Cost about m x n", "Needleman-Wunsch: global", "Smith-Waterman: local", "BLAST uses k-mer seeds", "Edit distance: kitten to sitting = 3"]
    },
    {
      id: 'bio-logs-scores', title: 'Logs in Bioinformatics: Phred, Log-Odds, Fold Change', tags: ['bio', 'expo'],
      chain: ["Probabilities get tiny", "Take logs to tame them", "Phred: Q = -10 log10(P)", "Log-odds scores add up", "log2 fold change is symmetric"],
      blurb: 'Okay, so biologists adore logs because tiny probabilities and huge ratios turn into friendly numbers that add up instead of multiply. Logs are the translator for numbers that scream.',
      detail: `<strong>Phred quality score</strong> (sequencing): <strong>Q = -10 log10(P_error)</strong>. It is the "how much do I trust this base?" score.
• Q10 = 1 error in 10 (90% accurate).
• Q20 = 1 in 100 (99%).
• <strong>Q30 = 1 in 1,000 (99.9%)</strong>, the standard "good" threshold.
• Q40 = 1 in 10,000.
Each +10 means 10 times fewer errors (same trick as decibels).

<strong>Log-odds scores</strong>: for matching a pattern, the score is log of (observed probability / chance probability). The magic is that logs turn a long product of probabilities into a <strong>sum</strong>, so scores for each position just add. BLOSUM62 matrices are log-odds scores in half-bit units.

<strong>Bit scores and E-values in BLAST</strong>:
• Bit score: a normalized log score. Higher = better match.
• <strong>E-value</strong>: how many hits with this score or better you expect by pure chance in a database that size. E = 1e-50 is a super strong match, real tea. E = 5 is basically noise. Bigger databases give bigger E for the same score, because more people means more coincidences.

<strong>Fold change</strong>: if a gene goes from 100 to 400 reads, that is 4x up, <strong>log2 FC = 2</strong>. If it drops to 25 (4x down), log2 FC = -2. Symmetric around zero, unlike raw ratios (4 vs 0.25), which make decreases look squished. Volcano plots show log2 fold change against -log10 p-value.

<strong>Entropy</strong> of a DNA position: H = -sum p log2 p. A fully conserved position (always A): 0 bits, zero surprise. Completely random (25% each): 2 bits, maximum chaos. <strong>Sequence logos</strong> show conservation as information content, so tall letters = important positions that evolution refuses to change.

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
      blurb: 'Okay, so this is clock math. Hit 12 and you start over, like the clock is too dramatic to count past it. Sounds silly. Plot twist: it is the base of almost all modern encryption.',
      detail: `Okay, so here is the tea. <strong>a mod n</strong> is just the leftover. It is the remainder when you divide a by n. Nothing more, nothing less.
• 17 mod 5 = <strong>2</strong>. 100 mod 7 = 2. -1 mod 5 = 4 (yep, it wraps around backwards, the clock does not care about your feelings).
• Clock gossip: 10 o'clock + 5 hours = 15, which is 3 o'clock. That is 15 mod 12 = 3.

When two numbers have the same remainder, we say "a is congruent to b mod n" (written a = b mod n). Translation: the clock sees them as the same person in different outfits.

<strong>Arithmetic still works, you just wrap as you go</strong>:
• (a + b) mod n = ((a mod n) + (b mod n)) mod n.
• (a x b) mod n = ((a mod n) x (b mod n)) mod n.
• You can reduce at every single step, so the numbers never balloon into monsters.

Example: 7^2 mod 10 = 49 mod 10 = 9. And 7^4 mod 10 = (7^2 mod 10)^2 mod 10 = 81 mod 10 = 1. See? We kept it small the whole time.

<strong>Powers mod n</strong> (repeated squaring, meaning you keep squaring and wrapping) turn 4^100 mod 33 into a few easy steps. Computers do this with numbers hundreds of digits long, in microseconds. Show-offs.

<strong>Caesar cipher</strong>: the oldest gossip trick. Shift each letter by k using mod 26. A shift of 3 turns A into D, and Z into C (25 + 3 = 28 mod 26 = 2). It is easy to break (only 26 keys, a bored cat could try them all), but it shows the idea.

<strong>Modular inverse</strong>: the number x that makes a x mod n = 1. It is the "undo" button. 3 x 7 = 21 = 1 mod 20, so 7 is the inverse of 3 mod 20. You find it with the extended Euclidean algorithm. RSA (your next stop) needs this badly.

Mod shows up everywhere, once you start looking:
• <strong>Hash tables</strong>: key mod table-size picks which bucket the data lives in.
• <strong>Checksums and credit-card numbers</strong> (the Luhn algorithm uses mod 10 to catch typos).
• <strong>Time</strong>: days of the week (mod 7), 24-hour clocks.
• Random number generators and <strong>Diffie-Hellman</strong> key exchange use big modular powers.

Why mod makes crypto possible, and this is the juicy part: raising to a power mod a big number is easy. Going backwards (the discrete logarithm) is brutally hard. That one-way street is the whole game.`,
      memory: 'Mod is whatever is left over after you take out all the full laps around the clock. The clock is the gossip who only reports the leftovers.',
      shortcut: 'Reduce early and often, never let numbers get fat. To find 3^20 mod 7: 3^2 = 9 = 2, 3^4 = 4, 3^8 = 16 = 2, 3^16 = 4, so 3^20 = 3^16 x 3^4 = 4 x 4 = 16 = 2.',
      examTip: 'Negative numbers: keep adding n until you are positive. -3 mod 7 = 4. Plot twist: programming languages disagree about the sign of the result, so test yours before you trust it.',
      facts: ["a mod n = remainder", "17 mod 5 = 2", "(a + b) mod n splits", "Caesar: shift mod 26", "Inverse: a x = 1 mod n", "Discrete log is hard"]
    },
    {
      id: 'rsa-toy', title: 'Primes and RSA (Toy Version)', tags: ['cyber', 'num'],
      chain: ["Pick two secret primes", "Multiply them: n", "Public key (n, e)", "Private key d", "Factoring n is the hard part"],
      blurb: 'Okay, so this is the idea behind HTTPS in one tiny example. Multiplying two primes is a snack. Un-multiplying a huge product is a nightmare. Heads up, THIS TOY IS NOT SECURE.',
      detail: `Okay, so <strong>RSA</strong> (Rivest, Shamir, Adleman, 1977) runs on one juicy fact: multiplying is easy, factoring (splitting a number back into its prime parts) is hard. Everyone knows the gossip, nobody can reverse it.

<strong>Toy example</strong> (real keys use primes with 300+ digits, this one fits on a napkin):
1. Pick primes p = 3 and q = 11. Multiply them and you get <strong>n = 33</strong>.
2. phi = (p - 1)(q - 1) = 2 x 10 = <strong>20</strong>. This is the secret sauce only the key owner can compute.
3. Pick a public exponent e that shares no common factor with 20: <strong>e = 7</strong>.
4. Find d so that e x d = 1 mod 20: 7 x 3 = 21 = 1 mod 20, so <strong>d = 3</strong>. (Yes, this is the modular inverse from the last card, called it.)
• Public key: (n = 33, e = 7). Private key: d = 3.

<strong>Encrypt</strong> message m = 4: c = m^e mod n = 4^7 mod 33 = 16,384 mod 33 = <strong>16</strong>.
<strong>Decrypt</strong>: m = c^d mod n = 16^3 mod 33 = 4,096 mod 33 = <strong>4</strong>. Message is back, nobody in the hallway understood a word.

Why it works: Euler's theorem says m^(e x d) = m mod n when e x d = 1 mod phi. The wrapping brings you right back home.

Why it is secure (for real sizes): to get d, you need phi, which needs p and q, which means <strong>factoring n</strong>. With a 2,048-bit n (617 digits), the best known classical attacks would take far longer than the age of the universe. That is a long time to hold a grudge.

Why this toy is not secure: anyone can factor 33 = 3 x 11 in a blink, then rebuild d. Gossip solved in two seconds.

How HTTPS really uses it: RSA (or elliptic curves) is slow, the lazy sibling. So it is only used to agree on a short secret key, and then a fast symmetric cipher like AES encrypts the actual traffic.

Digital signatures flip the roles: sign with the private key, and anyone can verify with the public key. It is like a signature everyone can check but nobody can forge.

Quantum plot twist: <strong>Shor's algorithm</strong> could factor large numbers quickly on a big quantum computer, which is why standards bodies (NIST) are rolling out post-quantum algorithms. Today's quantum machines are nowhere near that scale, so relax, but plan ahead.

Never implement your own crypto for real. Use vetted libraries. Seriously.`,
      memory: 'RSA is a padlock anyone can snap shut (public key) but only you can open (private key). The lock is built on a number nobody can easily split, and everybody just whispers about it.',
      shortcut: 'To check a toy RSA: e x d should be 1 mod phi. 7 x 3 = 21, and 21 mod 20 = 1. Good. If that fails, the drama starts and nothing downstream will work.',
      examTip: 'Real security comes from the SIZE of the primes, not the cleverness of the recipe. Textbook RSA without padding is also insecure. This is a learning example only.',
      facts: ["n = p x q", "phi = (p-1)(q-1)", "e x d = 1 mod phi", "Encrypt: m^e mod n", "Decrypt: c^d mod n", "Toy only: 33 is trivially factored"]
    },
    {
      id: 'entropy-passwords-birthday', title: 'Entropy, Password Strength and the Birthday Bound', tags: ['cyber', 'expo', 'prob'],
      chain: ["Strength = number of guesses", "Bits = log2(possibilities)", "Random beats clever", "Length beats complexity", "Hash collisions need only 2^(n/2)"],
      blurb: 'Okay, so how strong is your password, really? Count the possibilities, take log2, and be shocked. Then watch hashes crack sooner than you would ever guess.',
      detail: `Okay, so <strong>entropy in bits</strong> = log2(number of equally likely possibilities). It is just a "how many guesses would a stalker need" score. Each extra bit doubles the work for an attacker. Doubles. Every bit.

<strong>Random passwords</strong>: N symbols, length L: possibilities N^L, so entropy = <strong>L x log2(N)</strong>.
• 8 lowercase letters: 26^8 = 2.1 x 10^11. log2 = 8 x 4.70 = <strong>37.6 bits</strong>.
• 12 chars from 94 printable symbols: 12 x 6.55 = <strong>78.7 bits</strong>.
• 4 random words from a 2,048-word list: 4 x 11 = <strong>44 bits</strong>. 6 words: 66 bits.
• A 20-letter random lowercase password: 94 bits.

<strong>Attack speed</strong>: an offline attacker with fast hardware against a fast hash might try 10^10 guesses per second. That is ten billion guesses, every second, without a coffee break.
• 37.6 bits (2^37.6 = 2 x 10^11): 20 seconds. Yikes.
• 78.7 bits (2^78.7 = 5 x 10^23): about 1.6 million years (in the worst case you only need half the space on average, so even less, but still, good luck).
Slow, salted hashes (bcrypt, scrypt, Argon2) are the bouncers here. They cut the attacker's speed by a factor of millions.

<strong>Plot twist: human-chosen passwords are far weaker</strong> than the math suggests. "Password1!" looks complex, but it sits at the top of every attack list. Real entropy is what the attacker has to search, not the length you see on screen.

<strong>The tea, in lessons</strong>: length beats clever substitutions. Random beats memorable. Unique per site beats everything (because of credential stuffing, where attackers replay leaked passwords on other sites). Use a password manager and multi-factor authentication.

<strong>Birthday bound for hashes</strong>: a collision (two different inputs, same hash) shows up after only about <strong>2^(n/2)</strong> tries for an n-bit hash, not 2^n. Same gossip as 23 people sharing a birthday in a 365-day year (sqrt(365) is about 19). Collisions find each other way faster than you expect.
• A 128-bit hash: collision in about 2^64 tries (feasible for a large attacker over time). That is why MD5 (128 bit) is considered broken.
• SHA-256: 2^128 collision work. Currently out of reach.

<strong>Bit-length rule</strong>: add 10 bits, multiply the work by about 1,000 (2^10 = 1,024). A 128-bit key has 2^128 = 3.4 x 10^38 possibilities. That is a lot of zeros.`,
      memory: 'Every extra bit of entropy doubles the attacker\'s pain. Length adds bits faster than weird symbols do, so stop sprinkling exclamation marks and just go longer.',
      shortcut: 'Entropy per character: 26 lowercase = 4.7 bits, 62 alphanumeric = 5.95 bits, 94 printable = 6.55 bits. Multiply by length, done.',
      examTip: 'Entropy only counts if the password was chosen at random. A famous quote or "P@ssw0rd" has very few real bits, however long and fancy it looks. Attackers already know that gossip.',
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
      blurb: 'Okay, so every enzyme follows the same curve. More substrate, more speed, until every enzyme is busy and the speed hits a ceiling. Even workaholics have a limit.',
      detail: `Okay, so an enzyme has a limited number of active sites (the little pockets where the action happens). At low substrate concentration [S], more substrate means more bumping into enzymes, so more speed. At high [S], every enzyme is already working at full tilt and the rest of the substrate just waits in line, tapping its foot.

<strong>Michaelis-Menten equation</strong>: <strong>v = Vmax x [S] / (Km + [S])</strong>
• <strong>Vmax</strong>: the maximum speed (all enzymes busy, nobody on break).
• <strong>Km</strong>: the substrate concentration at which v = Vmax / 2. A low Km means the enzyme grabs substrate eagerly, like it has been waiting all day for the gossip.

Quick check: set [S] = Km: v = Vmax x Km / (2 Km) = <strong>Vmax / 2</strong>. Half speed, right on cue.

Example: Vmax = 100 uM/min, Km = 2 mM.
• [S] = 2 mM: v = 50.
• [S] = 8 mM: v = 100 x 8 / 10 = <strong>80</strong>.
• [S] = 100 mM: v = 100 x 100 / 102 = 98. Nearly saturated, the enzymes are maxed out.

Two moods to remember:
• Low [S] (much less than Km): v is about (Vmax / Km) x [S]. A straight line: first-order. Speed follows supply.
• High [S] (much more than Km): v is about Vmax. Flat: zero-order. Speed ignores supply, because the enzymes are the bottleneck.

<strong>Lineweaver-Burk</strong> plot: take reciprocals: <strong>1/v = (Km / Vmax)(1 / [S]) + 1 / Vmax</strong>. Plot twist, the curve turns into a straight line, so you can read Km and Vmax from the intercepts with a ruler. (Modern fits use nonlinear regression, but the line shows the logic.)

<strong>Inhibitors</strong> are the saboteurs. They change the curve:
• Competitive inhibitor: crashes the same pocket, so Km looks larger (you need more substrate to win), Vmax unchanged.
• Non-competitive: Vmax lower, Km unchanged.

The juicy neighbor link: this curve is the same shape as <strong>binding saturation</strong> (next card), <strong>Langmuir adsorption</strong> and the Monod growth model for bacteria. Whenever something saturates, expect this equation to show up wearing a different hat.

Function shape: it is the rational function from the graphs section, with a horizontal asymptote at Vmax. The ceiling it never quite touches.`,
      memory: 'Km is the "half-full" mark. Vmax is the full-throttle ceiling. The curve creeps toward the ceiling but never quite arrives, like a diet that starts on Monday.',
      shortcut: 'Quick reading: at [S] = Km you are at 50% of Vmax. At 9 x Km you are at 90%. At 19 x Km you are at 95%.',
      examTip: 'Km is a concentration (in mM or uM), Vmax is a rate. Do not mix their units, and do not confuse Km with how fast the enzyme is. Low Km means grabby, not fast.',
      facts: ["v = Vmax [S] / (Km + [S])", "[S] = Km gives v = Vmax/2", "9 x Km: 90% of Vmax", "Lineweaver-Burk: 1/v vs 1/[S]", "Competitive: Km up", "Same shape as binding saturation"]
    },
    {
      id: 'binding-kd-gibbs', title: 'Binding, Kd and Free Energy', tags: ['bio', 'expo'],
      chain: ["Molecules bind and unbind", "Kd = off-rate / on-rate", "Fraction bound = L / (Kd + L)", "dG = -RT ln K", "Each 5.7 kJ/mol = 10x tighter"],
      blurb: 'Okay, so how tightly does one molecule cling to another? One number (Kd) tells the whole relationship status, and a log formula turns it into energy.',
      detail: `Okay, so here is the couple: protein P + ligand L &harr; complex PL. They bind, they break up, they get back together. The drama never ends.

<strong>Kd (dissociation constant)</strong> = [P][L] / [PL] at equilibrium. Units: concentration. <strong>Smaller Kd = tighter binding.</strong> Low Kd means clingy. High Kd means commitment issues.
• Kd = 1 nM: very tight (like many antibodies, or a repressor on its DNA site).
• Kd = 1 mM: weak. They barely noticed each other.

<strong>Fraction of protein bound</strong>: <strong>theta = [L] / (Kd + [L])</strong>. Look familiar? Same saturation shape as Michaelis-Menten. Told you it gets around.
• [L] = Kd: 50% bound. [L] = 10 Kd: 91%. [L] = 0.1 Kd: 9%.

<strong>Free energy link</strong>: <strong>dG = -RT ln(K_assoc)</strong>, with K_assoc = 1 / Kd. At 25 C, RT = 2.48 kJ/mol; at 37 C, RT = 2.58 kJ/mol. (dG is Gibbs free energy, the "how much does nature want this to happen" score. More negative means nature is rooting for it.)
• K_assoc = 10^3 (Kd = 1 mM): dG = -2.48 x ln(1000) = -2.48 x 6.91 = <strong>-17.1 kJ/mol</strong>.
• Kd = 1 nM (K = 10^9): dG = -2.48 x 20.7 = <strong>-51 kJ/mol</strong>.
• Rule: each factor of 10 in K is worth RT ln 10 = <strong>5.7 kJ/mol</strong> at 25 C. That is about one hydrogen bond's worth.

Why it matters, the real tea: the equilibrium constant is an exponential in energy: <strong>K = e^(-dG / RT)</strong>. A small energy change causes a big change in binding. Mutate one amino acid that costs 5.7 kJ/mol and binding gets 10x weaker. One tiny typo, a tenfold breakup.

<strong>Boltzmann factor</strong>: the probability of a state with extra energy E is proportional to e^(-E / kT). It decides how many molecules have enough energy to react. Think of it as the bouncer who only lets energetic molecules into the party.

Practical numbers: a transcription factor with a Kd of 10 nM and 20 molecules in a 1 fL cell (33 nM): it is mostly bound (33 / 43 = 77%). With 3 molecules (5 nM): 5 / 15 = 33%. Small counts and a tight Kd make gene switching sensitive to molecule number. Every single molecule counts.

Neighbor link: this is the same equation used in the thermodynamics section and the Nernst equation. Same gossip, new cast.`,
      memory: 'Kd is the concentration at which half the protein is occupied. Low Kd, sticky. High Kd, slippery.',
      shortcut: 'Every 10x change in Kd = 5.7 kJ/mol (at 25 C, 5.9 at 37 C). So 100x = 11.4 kJ/mol, 1000x = 17.1 kJ/mol.',
      examTip: 'Do not confuse Kd (dissociation) with K (association). They are reciprocals, and the sign of dG flips the same way. Classic trap, do not fall for it.',
      facts: ["Kd = [P][L]/[PL]", "Fraction bound = L/(Kd + L)", "dG = -RT ln K", "RT = 2.48 kJ/mol at 25 C", "10x in K = 5.7 kJ/mol", "L = 10 Kd: 91% bound"]
    },
    {
      id: 'hill-toggle-dilution', title: 'Hill Curves, Gene Switches and Dilution', tags: ['bio', 'calc'],
      chain: ["Cooperative binding is steeper", "Hill: x^n / (K^n + x^n)", "Mutual repression = toggle", "Steady state: production = loss", "Growth dilutes proteins"],
      blurb: 'Okay, so this is the math behind the Acheron toggle switch: why two genes that bully each other can remember, and how cell growth quietly erases proteins behind your back.',
      detail: `Okay, so <strong>Hill function</strong> for cooperative binding (where binding one molecule makes the next one want in too, peer pressure style): <strong>fraction = x^n / (K^n + x^n)</strong>.
• n = 1: gentle and chill (Michaelis-Menten shape).
• n = 2 or more: a steep, switch-like S-curve. Bigger n, sharper switch. It is basically off, off, off, then BOOM, on.

A repressor (a gene's bully) makes expression fall as it increases: <strong>rate = alpha / (1 + (R / K)^n)</strong>.

<strong>Rate equation for one protein</strong>: dx/dt = production - loss. Money in, money out.
• Loss has two parts: <strong>degradation</strong> (rate d, the cell actively shredding it) and <strong>dilution</strong> by cell growth (rate mu, the cell just getting bigger and spreading it thin).
• Growth: a cell doubling every T minutes has mu = ln(2) / T. Doubling every 30 min: mu = 0.693 / 0.5 h = <strong>1.39 per hour</strong>.
• Total loss = (d + mu) x. For a stable protein (d near 0), dilution alone halves the amount every doubling time.
• <strong>Steady state</strong> (dx/dt = 0, nothing is changing): x = production / (d + mu).

<strong>Toggle switch</strong> (two genes, x and y, each one repressing the other, a proper rivalry), simplified with loss rate 1:
dx/dt = alpha / (1 + y^n) - x, dy/dt = alpha / (1 + x^n) - y.

Take alpha = 10 and n = 2. Look for steady states, where both derivatives are zero:
• <strong>Symmetric</strong>: x = y with x (1 + x^2) = 10. x = 2 works (2 x 5 = 10). Plot twist: it is <strong>unstable</strong>. A tiny push either way grows, like a pencil balanced on its tip.
• <strong>Asymmetric A</strong>: x about 9.9, y = 10 / (1 + 98) = 0.1. Check: x = 10 / (1 + 0.01) = 9.9. It checks out and is stable. X wins, Y is silenced.
• <strong>Asymmetric B</strong>: y about 9.9, x about 0.1. Also stable. Y wins this time.
So there are <strong>three</strong> crossing points: two stable states and one unstable in between. That is <strong>bistability</strong>, and it is memory: the system stays in whichever state it got pushed into. Grudges that last.

With n = 1 you get only one steady state and no memory. <strong>Steepness is required.</strong> No drama, no memory.

If one side has a much stronger promoter (alpha_x = 10, alpha_y = 1, say), the three crossings can merge into one and the switch becomes monostable. One bully always wins. That is the dead switch from the BioChem course.

Noise, the chaos factor: with few molecules, random fluctuation can push the system over the hill between states. That is the flip-rate question the project needs the lab to answer.

Numerical solving: computers integrate these ODEs (equations of change) in small steps (Euler: x_new = x + dt x dx/dt), or use stochastic simulation (Gillespie) when molecule counts are small and luck matters.`,
      memory: 'Hill steepness n is how switch-like the response is. Two steep mutual repressors are a coin that stays heads or tails once flipped. n = 1 is a dimmer, no memory.',
      shortcut: 'To check if a symmetric steady state is unstable, nudge x up a tiny bit: if y falls and that pushes x up even more, it runs away. Positive feedback in disguise.',
      examTip: 'Dilution is not decay but acts exactly like it. In a fast-growing cell, "stable" proteins still vanish with a half-life equal to the doubling time. Sneaky.',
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
      blurb: 'Okay, so this is the whole math gossip column, compressed. Every section, one page, zero fluff.',
      detail: `<strong>Algebra</strong>, the foundation of the whole friend group
• Quadratic: x = (-b +/- sqrt(b^2 - 4ac)) / 2a. Vertex x = -b / 2a.
• (a+b)^2 = a^2 + 2ab + b^2. (a+b)(a-b) = a^2 - b^2.
• Slope m = (y2 - y1) / (x2 - x1). Line y = mx + b.
• Perpendicular slopes multiply to -1.

<strong>Exponents and logs</strong>, the drama about growth
• a^m a^n = a^(m+n). (a^m)^n = a^(mn). a^0 = 1. a^-n = 1/a^n.
• log(xy) = log x + log y. log(x^n) = n log x. log_b x = ln x / ln b.
• Growth: A = A0 e^(rt). Doubling time = 0.693 / r (rule of 70). Half-life = 0.693 / r.
• pH = -log[H+]. dB = 10 log10(I/I0). Q = -10 log10(P).

<strong>Counting, probability, statistics</strong>, the odds and the rumors
• n! , P(n,k) = n!/(n-k)!, C(n,k) = n!/(k!(n-k)!).
• P(not A) = 1 - P(A). Independent AND: multiply.
• Bayes: P(A|B) = P(B|A) P(A) / P(B).
• Binomial: mean np, SD sqrt(np(1-p)).
• z = (x - mean)/SD. 68-95-99.7. SE = SD / sqrt(n). 95% CI = mean +/- 1.96 SE.

<strong>Trig</strong>, the triangle and wave crowd
• SOH CAH TOA. sin^2 + cos^2 = 1. Law of cosines c^2 = a^2 + b^2 - 2ab cos C.
• 2 pi rad = 360 degrees. Period = 2 pi / B. RMS = peak / sqrt(2).

<strong>Linear algebra</strong>, matrices and their secrets
• Dot: a.b = |a||b|cos(theta). 2x2 det = ad - bc. Inverse = (1/det)[[d,-b],[-c,a]].
• A v = lambda v. Sum of eigenvalues = trace.

<strong>Calculus</strong>, the rate-of-change tea
• d/dx x^n = n x^(n-1). d/dx e^x = e^x. d/dx sin x = cos x.
• Integral of x^n = x^(n+1)/(n+1). FTC: F(b) - F(a).
• Max/min: f' = 0.

<strong>Applied</strong>, where it all gets real
• Enzyme: v = Vmax S / (Km + S). Binding: theta = L / (Kd + L). dG = -RT ln K.
• Entropy bits = L log2(N). Collision bound 2^(n/2).
• Expected matches of a k-mer: G / 4^k.`,
      memory: 'Keep this tab handy while practicing. Nobody memorizes everything, people memorize WHERE the gossip is kept.',
      shortcut: 'Powers of 2: 2^10 = 1,024 (1k), 2^20 = 1M, 2^30 = 1G. Log10(2) = 0.301. ln 2 = 0.693. Those four numbers rescue so many mental calculations it is almost rude.',
      examTip: 'Units and signs first. After any formula, ask: "is this answer the right size and sign?" If it smells off, it is off.',
      facts: ["x = (-b +/- sqrt(b^2-4ac))/2a", "Bayes: P(B|A)P(A)/P(B)", "SE = SD / sqrt(n)", "sin^2 + cos^2 = 1", "d/dx x^n = n x^(n-1)", "dG = -RT ln K"]
    },
    {
      id: 'ref-mistakes-mental', title: 'Mental Math Tricks and Top Mistakes', tags: ['ref'],
      chain: ["Estimate first", "Use shortcuts", "Check the units", "Check the sign", "Avoid the classic slips"],
      blurb: 'Okay, so here are the fast tricks and the classic traps, all in one place. Spot-check every answer in 10 seconds and save yourself the embarrassment.',
      detail: `<strong>Mental math shortcuts</strong>, the party tricks
• <strong>x 5</strong>: multiply by 10, halve. 36 x 5 = 360 / 2 = 180.
• <strong>x 9</strong>: x 10 then subtract the number. 47 x 9 = 470 - 47 = 423.
• <strong>x 11</strong>: add the digits in the middle. 34 x 11 = 3(3+4)4 = 374.
• <strong>Squares ending in 5</strong>: n5^2 = n(n+1) then 25. 35^2 = 3 x 4 = 12, then 25: 1,225.
• <strong>Near 100</strong>: 98 x 97 = (100-2)(100-3) = 10,000 - 500 + 6 = 9,506.
• <strong>Percent</strong>: 10% = shift the decimal. 15% = 10% + half of it. 1% of x = x / 100.
• <strong>Divisible by</strong>: 3 or 9 by digit sum, 4 by last two digits, 5 by last digit.
• <strong>Rule of 72/70</strong> for doubling time. <strong>2^10 = 1,000</strong> for bits and bytes.
• <strong>Estimating</strong>: round to 1 significant figure, then adjust. 4,873 x 0.52 is about 5,000 x 0.5 = 2,500.

<strong>Top 10 mistakes</strong>, the hall of shame
1. (a + b)^2 = a^2 + b^2 (forgot 2ab, the middle child always gets forgotten).
2. Not flipping an inequality after multiplying by a negative.
3. Distributing a minus sign wrongly: -(x - 3) = -x + 3.
4. Adding fractions by adding tops and bottoms.
5. log(x + y) = log x + log y. (No!)
6. Degrees vs radians on the calculator.
7. Treating -3^2 as (-3)^2.
8. Dividing by zero or taking the log of zero or a negative.
9. Forgetting "+ C", or the chain rule, in calculus.
10. Reporting 12 digits when your data has 2. Overprecision is a lie.

<strong>Sanity checks</strong>, the smell test: is the size reasonable? Is the sign right? Do the units match? Does a special case (like 0 or 1) behave? If an answer says a human walks 500 m/s, stop and look again. Usain Bolt does not do that.

<strong>Study tips</strong>: do problems by hand, then check. Explain it aloud like gossip, because if you can spill the tea, you know the tea. Review mistakes more than successes. Use the Today quiz daily, mark what you really learned, and return to the Connections map to see how topics link.`,
      memory: 'Estimate first, calculate second, sanity-check third. The estimate catches slips the calculator cannot, because the calculator will happily lie to your face.',
      shortcut: '2-digit squares: (a + b)^2 split as tens and ones. 63^2 = 60^2 + 2(60)(3) + 9 = 3,600 + 360 + 9 = 3,969.',
      examTip: 'If an answer feels wrong, it usually is. Trust that feeling, then hunt down the slip: sign, unit, or a dropped term.',
      facts: ["Squares ending in 5: n(n+1) then 25", "x 9: x 10 minus the number", "x 11: add neighbors", "Estimate with 1 sig fig", "Check size, sign, units", "Explain aloud to learn"]
    }
  ]
}
];

const ALL_CONCEPTS = SECTIONS.flatMap(s => s.concepts);

