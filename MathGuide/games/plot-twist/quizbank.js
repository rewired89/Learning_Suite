/* PLOT TWIST quiz bank: 5 questions per lesson. Gossip voice, no em dashes. */
const GAME_QUIZ = (() => {
  const Q = (q, o, a, w) => ({ q, o, a, w })
  return {
    order: [
      Q('What is 2 + 3 x 4?', ['14', '20', '24'], 0, 'Multiply first: 3 x 4 = 12, then add 2.'),
      Q('What is (2 + 3) x 4?', ['20', '14', '9'], 0, 'Brackets first: 5 x 4.'),
      Q('Which comes first in order of operations?', ['Brackets', 'Addition', 'Subtraction'], 0, 'Brackets, powers, multiply/divide, add/subtract.'),
      Q('What is 10 - 4 + 2?', ['8', '4', '12'], 0, 'Left to right for same-level operations: 6 + 2.'),
      Q('What is 2 x 3 squared (2 x 3^2)?', ['18', '36', '12'], 0, 'Power first: 3^2 = 9, then x 2.'),
    ],
    pizza: [
      Q('3/4 means...', ['3 parts out of 4', '4 parts out of 3', '3 plus 4'], 0, 'Top is how many you have, bottom is the total.'),
      Q('Which fraction equals 1/2?', ['2/4', '1/3', '2/3'], 0, 'Same amount, different slice sizes.'),
      Q('What is 1/4 + 1/4?', ['1/2', '2/8', '1/8'], 0, 'Same slice size, so add the tops: 2/4 = 1/2.'),
      Q('To add 1/2 + 1/3 you first...', ['Match the slice sizes (common denominator)', 'Add the tops and bottoms', 'Multiply them'], 0, 'Use sixths: 3/6 + 2/6 = 5/6.'),
      Q('A fraction is also a...', ['Division', 'Subtraction', 'Power'], 0, '3/4 means 3 divided by 4.'),
    ],
    balance: [
      Q('To solve x + 5 = 12, you...', ['Subtract 5 from both sides', 'Add 5 to both sides', 'Subtract 5 from one side only'], 0, 'Undo with the opposite on both sides.'),
      Q('Solve 2x = 14.', ['x = 7', 'x = 12', 'x = 28'], 0, 'Divide both sides by 2.'),
      Q('Solve 3x + 1 = 10.', ['x = 3', 'x = 11/3', 'x = 9'], 0, 'Subtract 1 (9), then divide by 3.'),
      Q('When undoing several steps, you undo them...', ['In reverse order', 'In the same order', 'In any order'], 0, 'Like taking off socks after shoes.'),
      Q('How can you check your answer?', ['Plug x back into the original equation', 'Ask a friend', 'Add 1'], 0, 'Both sides should match.'),
    ],
    line: [
      Q('In y = mx + b, m is the...', ['Slope', 'Intercept', 'Origin'], 0, 'Rise over run.'),
      Q('In y = mx + b, b is the...', ['Starting height (y-intercept)', 'Slope', 'Speed'], 0, 'Where the line crosses the y axis.'),
      Q('A negative slope means the line...', ['Goes down to the right', 'Goes up to the right', 'Is flat'], 0, 'Falling line.'),
      Q('What is the slope of the line through (0,0) and (2,6)?', ['3', '2', '6'], 0, 'Rise 6 over run 2.'),
      Q('How many points do you need to fix a straight line?', ['Two', 'One', 'Three'], 0, 'Two points determine a line.'),
    ],
    parab: [
      Q('In y = ax^2 + bx + c, a positive a makes the curve...', ['Open upward', 'Open downward', 'Flat'], 0, 'A smile.'),
      Q('Negative a makes the curve...', ['Open downward', 'Open upward', 'A line'], 0, 'A frown.'),
      Q('The roots of a parabola are where it...', ['Crosses y = 0', 'Reaches its peak', 'Crosses x = 0'], 0, 'Solutions of the equation.'),
      Q('The highest or lowest point is the...', ['Vertex', 'Root', 'Slope'], 0, 'The turning point.'),
      Q('A thrown ball follows a...', ['Parabola', 'Straight line', 'Circle'], 0, 'Gravity bends the path.'),
    ],
    growth: [
      Q('Steady growth (like +5 each day) is...', ['Linear', 'Exponential', 'Random'], 0, 'Adding the same amount.'),
      Q('Exponential growth...', ['Multiplies each step', 'Adds each step', 'Stays flat'], 0, 'Doubling, tripling...'),
      Q('Ten doublings is about...', ['A thousand times', 'Twenty times', 'A hundred times'], 0, '2^10 = 1024.'),
      Q('Starting with 1 and doubling 5 times gives...', ['32', '10', '16'], 0, '2^5.'),
      Q('Exponential growth often feels...', ['Slow, then suddenly explosive', 'Steady', 'Fast, then slow'], 0, 'Early steps look harmless.'),
    ],
    logs: [
      Q('log base 10 of 1000 is...', ['3', '10', '100'], 0, '10 x 10 x 10.'),
      Q('A log scale turns multiplying into...', ['Adding', 'Dividing', 'Subtracting only'], 0, 'Equal steps are equal ratios.'),
      Q('Each pH step is a ...', ['Tenfold change', 'Doubling', 'Plus one unit of acid'], 0, 'pH is a log scale.'),
      Q('log base 10 of 1 is...', ['0', '1', '10'], 0, 'Zero tens multiplied.'),
      Q('Why use a log scale for earthquakes?', ['The sizes span huge ranges', 'It looks nicer', 'Quakes are small'], 0, 'It squeezes huge ranges into readable numbers.'),
    ],
    dice: [
      Q('Probability is a number from...', ['0 to 1', '0 to 100 only', '1 to 6'], 0, '0 impossible, 1 certain.'),
      Q('The chance of rolling a 6 on one fair die is...', ['1/6', '1/3', '6'], 0, 'One face out of six.'),
      Q('Flipping two fair coins, the chance of two heads is...', ['1/4', '1/2', '1/3'], 0, 'Independent chances multiply: 1/2 x 1/2.'),
      Q('Small samples are...', ['Noisy, they can mislead', 'Perfectly accurate', 'Always 50/50'], 0, 'Law of large numbers needs many trials.'),
      Q('After 5 heads in a row, the next flip of a fair coin is...', ['Still 50/50', 'More likely tails', 'More likely heads'], 0, 'The coin has no memory.'),
    ],
    stats: [
      Q('The mean is...', ['The total divided by the count', 'The middle value', 'The most common value'], 0, 'The average.'),
      Q('The median is...', ['The middle value when sorted', 'The total', 'The largest'], 0, 'Half above, half below.'),
      Q('One huge outlier moves the...', ['Mean a lot, median barely', 'Median a lot, mean barely', 'Neither'], 0, 'Medians resist outliers.'),
      Q('For skewed data like salaries, a better typical value is the...', ['Median', 'Mean', 'Maximum'], 0, 'A billionaire drags the mean.'),
      Q('The mean of 2, 4, 6 is...', ['4', '12', '6'], 0, '12 divided by 3.'),
    ],
    trig: [
      Q('On the unit circle, sine is the...', ['Height', 'Sideways position', 'Angle'], 0, 'Cosine is the sideways part.'),
      Q('A full circle is...', ['360 degrees or 2 pi radians', '180 degrees', '90 degrees'], 0, 'Two ways to say the same lap.'),
      Q('Sine traced over time makes...', ['A repeating wave', 'A straight line', 'A spiral'], 0, 'This is the shape of oscillations.'),
      Q('sin(90 degrees) is...', ['1', '0', '-1'], 0, 'Top of the circle.'),
      Q('cos(0 degrees) is...', ['1', '0', '-1'], 0, 'All the way to the right.'),
    ],
    cipher: [
      Q('Modular arithmetic wraps around like a...', ['Clock', 'Ruler', 'Staircase'], 0, '13 hours later than 1 o\'clock is still on the clock face.'),
      Q('A Caesar cipher...', ['Shifts each letter by a fixed amount', 'Hashes the text', 'Reverses the word'], 0, 'The shift is the key.'),
      Q('How many useful shifts does the Caesar cipher have?', ['25', '2', '100'], 0, 'Only 25, so brute force wins.'),
      Q('What is 25 mod 26?', ['25', '0', '1'], 0, 'Less than the modulus, so no change.'),
      Q('With a shift of 3, A becomes...', ['D', 'C', 'B'], 0, 'A to B, C, D.'),
    ],
  }
})()
