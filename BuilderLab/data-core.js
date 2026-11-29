/* BUILDER LAB core data: the 7 phases, dependencies, knowledge graph, projects, tag info (prerequisites and alternative explanations), resources.
   Later phases are OUTLINES on purpose. Detailed lessons get generated as you advance. Gossip voice, no em dashes. */
const PHASES = [
  { n: 1, name: 'Math and programming foundations', short: 'Foundations', months: '1 to 3', color: '#5eead4',
    objective: 'Understand mathematical relationships, read graphs, rearrange equations and turn math into code.',
    subjects: ['Fractions, ratios, percentages', 'Exponents', 'Algebra and equation rearranging', 'Functions and graphs', 'Coordinate systems', 'Basic probability', 'Python: variables, types, conditionals, loops, functions, lists, dictionaries, files, debugging, plotting'],
    tools: ['Python 3', 'This lab (in-page Python)'],
    projects: ['p1calc', 'p1pop', 'p1graph', 'p1sim'],
    advance: ['Interpret a function', 'Explain how inputs affect outputs', 'Rearrange basic equations', 'Read a graph', 'Write simple Python functions', 'Debug basic errors', 'Explain what my code does'],
    links: [['plot-twist', 'order'], ['plot-twist', 'pizza'], ['plot-twist', 'balance'], ['plot-twist', 'line'], ['plot-twist', 'parab'], ['plot-twist', 'graphs'], ['plot-twist', 'growth'], ['plot-twist', 'dice'], ['white-hat', 'shell'], ['white-hat', 'py1'], ['white-hat', 'py2'], ['white-hat', 'py3']],
    cards: [['MathGuide', 'number-types'], ['MathGuide', 'fractions-percent'], ['MathGuide', 'ratios-variation'], ['MathGuide', 'solving-equations'], ['MathGuide', 'what-is-function'], ['MathGuide', 'probability-basics'], ['MathGuide', 'exponent-rules']],
    suite: [['Plot Twist (math game)', 'MathGuide/games/plot-twist/index.html'], ['White Hat levels 1 and 2 (Python)', 'CyberGuide/games/white-hat/index.html'], ['MathGuide cards', 'MathGuide/index.html']] },
  { n: 2, name: 'Systems thinking, physics and dynamics', short: 'Systems', months: '4 to 6', color: '#60a5fa',
    objective: 'Understand how systems change over time, how variables interact and how feedback shapes behavior.',
    subjects: ['Systems architecture, inputs, outputs, states', 'Feedback loops (positive and negative)', 'Equilibrium, stability, instability', 'Delays and nonlinear systems', 'Basic mechanics, energy, electricity', 'Intro calculus ideas', 'Intro differential equations'],
    tools: ['Python', 'NumPy', 'Matplotlib', 'Numerical simulation'],
    projects: ['p2thermo', 'p2pop', 'p2feedback', 'p2delay'],
    advance: ['Identify variables and states', 'Explain a feedback loop', 'Read behavior over time', 'Recognize stability and instability', 'Build a basic simulation', 'Explain limits of a simplified model'],
    links: [['escape-velocity', 'drive'], ['escape-velocity', 'fall'], ['escape-velocity', 'push'], ['escape-velocity', 'swing'], ['escape-velocity', 'work'], ['escape-velocity', 'relmotion'], ['escape-velocity', 'heat'], ['live-wire', 'feedback'], ['live-wire', 'pid'], ['live-wire', 'tf'], ['live-wire', 'rc'], ['bit-in-a-bug', 'feedback'], ['bit-in-a-bug', 'toggle']],
    cards: [['PhysicsGuide', 'newton-second'], ['PhysicsGuide', 'conservation-energy'], ['CircuitGuide', 'feedback-basics'], ['CircuitGuide', 'pid-control'], ['CircuitGuide', 'stability-response'], ['BioChemGuide', 'feedback-loops'], ['BioChemGuide', 'bistability-hysteresis'], ['MathGuide', 'limits-rates'], ['MathGuide', 'derivatives']],
    suite: [['Escape Velocity (physics game)', 'PhysicsGuide/games/escape-velocity/index.html'], ['Live Wire, feedback and PID lessons', 'CircuitGuide/games/live-wire/index.html']] },
  { n: 3, name: 'Statistics, experiments and causal reasoning', short: 'Statistics', months: '7 to 9', color: '#a78bfa',
    objective: 'Investigate claims, analyze data, design experiments and tell meaningful evidence from misleading results.',
    subjects: ['Descriptive statistics', 'Probability and distributions', 'Sampling, bias, measurement error', 'Correlation, causation, confounding', 'Experimental controls and design', 'Hypotheses', 'Bayesian reasoning', 'Reproducibility', 'Causal inference basics'],
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
    projects: ['p3corr', 'p3exp', 'p3public'],
    advance: ['Interpret statistical results', 'Spot confounders', 'Explain correlation vs causation', 'Design a controlled experiment', 'Interpret uncertainty', 'Judge whether evidence supports a claim'],
    links: [['plot-twist', 'dice'], ['plot-twist', 'bayes'], ['plot-twist', 'stats'], ['plot-twist', 'pvalue']],
    cards: [['MathGuide', 'probability-basics'], ['MathGuide', 'center-spread'], ['MathGuide', 'normal-distribution'], ['MathGuide', 'sampling-confidence'], ['MathGuide', 'hypothesis-correlation'], ['MathGuide', 'conditional-bayes'], ['NeuroGuide', 'noise-snr']],
    suite: [['Plot Twist: Bayes and p-values lessons', 'MathGuide/games/plot-twist/index.html']] },
  { n: 4, name: 'Scientific specialization (choose ONE track)', short: 'Specialize', months: '10 to 12', color: '#f472b6',
    objective: 'Pick a track and build a foundation for modeling real cognition or real cells.',
    subjects: ['TRACK A, Neuroscience and cognitive science: neuroanatomy, neurons, synapses, neurophysiology, attention, memory, perception, learning, brain signals, EEG, plasticity', 'TRACK B, Cellular and molecular biology: cell and molecular biology, DNA, RNA, proteins, genetics, biochemistry, metabolism, microbiology, gene expression, systems biology, bioinformatics'],
    tools: ['Python', 'Public datasets (Allen Brain Atlas, open neuroscience data, NCBI, Galaxy)'],
    projects: ['p4data', 'p4model'],
    advance: ['Explain basic mechanisms', 'Identify interacting components', 'Interpret a relevant dataset', 'Explain a scientific model', 'Separate the model from reality', 'Reproduce or analyze a result'],
    links: [['mind-the-gap', 'neuron'], ['mind-the-gap', 'ions'], ['mind-the-gap', 'rest'], ['mind-the-gap', 'spike'], ['mind-the-gap', 'synapse'], ['mind-the-gap', 'plasticity'], ['mind-the-gap', 'eegwhat'], ['mind-the-gap', 'bands'], ['mind-the-gap', 'epoch'], ['bit-in-a-bug', 'dna'], ['bit-in-a-bug', 'dogma'], ['bit-in-a-bug', 'enzymes'], ['bit-in-a-bug', 'operon'], ['bit-in-a-bug', 'crispr'], ['bit-in-a-bug', 'feedback']],
    cards: [['NeuroGuide', 'neuron-anatomy'], ['NeuroGuide', 'plasticity'], ['NeuroGuide', 'what-eeg-measures'], ['NeuroGuide', 'epoching-averaging'], ['BioChemGuide', 'dna-replication'], ['BioChemGuide', 'protein-structure'], ['BioChemGuide', 'genes-and-alleles'], ['BioChemGuide', 'metabolism-respiration']],
    suite: [['Mind the Gap (Track A)', 'NeuroGuide/games/mind-the-gap/index.html'], ['Bit in a Bug (Track B)', 'BioChemGuide/games/bit-in-a-bug/index.html']] },
  { n: 5, name: 'AI, machine learning and computational modeling', short: 'AI and ML', months: '13 to 15', color: '#fbbf24',
    objective: 'Build, evaluate and deploy predictive models, and ship practical AI applications.',
    subjects: ['Linear algebra, derivatives, optimization, numerical methods', 'Supervised and unsupervised learning, features, evaluation, overfitting, data leakage', 'Neural networks and deep learning basics', 'Scientific computing, parameter estimation, sensitivity analysis, model validation', 'AI engineering: APIs, Git, LLM integration, embeddings, vector databases, RAG, structured outputs, tool calling, evaluation, logging, testing, deployment'],
    tools: ['Python', 'scikit-learn', 'PyTorch or similar', 'Git and GitHub', 'An LLM API'],
    projects: ['p5predict', 'p5compare', 'p5rag', 'p5app'],
    advance: ['Explain how a model works', 'Evaluate a model properly', 'Detect overfitting', 'Explain data leakage', 'Compare approaches', 'Build a working application', 'Evaluate it with measurable criteria'],
    links: [['plot-twist', 'vectors'], ['plot-twist', 'matrix'], ['plot-twist', 'deriv'], ['plot-twist', 'optim'], ['mind-the-gap', 'classify'], ['white-hat', 'jwt']],
    cards: [['CyberGuide', 'ai-landscape'], ['CyberGuide', 'ml-problem-types'], ['CyberGuide', 'data-preparation'], ['CyberGuide', 'linear-logistic'], ['CyberGuide', 'neural-networks'], ['CyberGuide', 'llm-internals'], ['CyberGuide', 'embeddings-vector-search'], ['CyberGuide', 'rag'], ['CyberGuide', 'apis-sessions-tokens'], ['CyberGuide', 'llm-security'], ['MathGuide', 'vectors-dot-cross'], ['MathGuide', 'matrix-basics'], ['MathGuide', 'derivatives'], ['MathGuide', 'optimization']],
    suite: [['White Hat (APIs, Git, security)', 'CyberGuide/games/white-hat/index.html']] },
  { n: 6, name: 'Electronics, instrumentation and measurement', short: 'Instruments', months: '16 to 18', color: '#fb923c',
    objective: 'Collect measurements from physical systems and connect hardware to your models.',
    subjects: ['Voltage, current, resistance, circuits', 'Analog and digital signals, sampling, signal processing', 'Sensors, calibration, noise', 'Microcontrollers and data acquisition', 'Instrumentation'],
    tools: ['Arduino or ESP32', 'Breadboard, multimeter, jumper wires, basic sensors', 'Python'],
    projects: ['p6env', 'p6anom'],
    advance: ['Explain how a sensor works', 'Collect data', 'Identify noise sources', 'Explain calibration', 'Process measurements', 'Connect hardware to software', 'Explain accuracy limits'],
    links: [['live-wire', 'sensors'], ['live-wire', 'adc'], ['live-wire', 'noise'], ['live-wire', 'uart'], ['live-wire', 'i2c'], ['live-wire', 'timers'], ['live-wire', 'pwm'], ['mind-the-gap', 'sampling'], ['mind-the-gap', 'fourier'], ['mind-the-gap', 'dfilter'], ['mind-the-gap', 'noise'], ['mind-the-gap', 'adc'], ['escape-velocity', 'filter']],
    cards: [['CircuitGuide', 'sensors-actuators'], ['CircuitGuide', 'sampling-adc-dac'], ['CircuitGuide', 'noise-emi'], ['CircuitGuide', 'analog-input'], ['CircuitGuide', 'what-is-mcu'], ['CircuitGuide', 'testing-measurement'], ['NeuroGuide', 'sampling-nyquist'], ['NeuroGuide', 'digital-filters']],
    suite: [['Live Wire (38 electronics lessons)', 'CircuitGuide/games/live-wire/index.html'], ['Dead Signal', 'CircuitGuide/games/dead-signal/index.html']] },
  { n: 7, name: 'Research and invention', short: 'Research', months: '19 to 24 and ongoing', color: '#f87171',
    objective: 'Find a real unresolved question and attempt to answer it with modeling, experiments or engineering.',
    subjects: ['Literature review and research methodology', 'Finding research gaps', 'Hypotheses and experimental design', 'Model development and reproducibility', 'Scientific documentation and technical communication', 'Open-source research', 'Ethics and safety', 'Working with specialists'],
    tools: ['Everything from phases 1 to 6'],
    projects: ['p7final'],
    advance: ['Defined problem', 'Literature review', 'Research question and hypothesis', 'Architecture and methodology', 'Prototype', 'Evaluation and results', 'Limitations', 'Reproducibility instructions', 'Future research'],
    links: [['white-hat', 'report'], ['mind-the-gap', 'ethics']],
    cards: [['CyberGuide', 'threat-modeling'], ['CyberGuide', 'data-protection']],
    suite: [] }
]
/* extra dependency arrows besides the chain 1>2>3>4>5>6>7 */
const PHASE_DEPS = [[1, 5], [3, 5], [2, 6], [4, 7], [5, 7], [6, 7]]

/* Phase 1 weekly outline. ready:true means the full lesson exists in lessons-p1.js */
const P1_WEEKS = [
  { w: 1, title: 'What is a model, and how do numbers move', lessons: ['l1', 'l2', 'l3'] },
  { w: 2, title: 'Functions, graphs and your first code', lessons: ['l4', 'l5', 'l6'] },
  { w: 3, title: 'Conditionals, lists and dictionaries', outline: ['Decisions with if and else', 'Lists as data series', 'Dictionaries as records', 'Probability as a fraction of outcomes'] },
  { w: 4, title: 'Coordinate systems and plotting', outline: ['x and y as inputs and outputs', 'Plotting a list', 'Reading slope and trend', 'Exponents and powers'] },
  { w: 5, title: 'Files, debugging, project 1', outline: ['Reading and writing files', 'Debugging like a detective', 'PROJECT 1: mathematical calculator'] },
  { w: 6, title: 'Project 2: population growth model', outline: ['Model on paper first', 'Code the loop', 'Add a limit (carrying capacity)', 'Explain the limits of the model'] },
  { w: 7, title: 'Project 3: interactive graph', outline: ['Inputs that change outputs', 'Sliders and parameters', 'Explain what each parameter does'] },
  { w: 8, title: 'Project 4: financial or resource growth', outline: ['Compound growth with withdrawals', 'Scenarios and comparison', 'Document assumptions'] },
  { w: 9, title: 'Milestone: build, break and modify a model', outline: ['Pick a system', 'Model it', 'Change inputs', 'Interpret outputs and list limitations'] }
]

/* Tag info: which lesson teaches it, and rotating alternative explanations used when you keep missing it. */
const TAGS = {
  systems: { name: 'Systems', lesson: 'l1', alts: ['Think of a system as a machine with a dashboard. The dashboard shows the STATE (what is true right now). The knobs are INPUTS. The rules decide how the state changes each tick.', 'Pick any bank account. State: the balance. Input: deposits. Rule: interest. If you can list those three for something, you modeled a system.'] },
  variables: { name: 'Variables', lesson: 'l1', alts: ['A variable is a labeled box that holds a number that can change. "level", "rate", "time" are boxes. The model is the rules for how the boxes change.', 'Draw the thing. Circle every quantity that can change. Those circles are your variables.'] },
  percent: { name: 'Percentages', lesson: 'l2', alts: ['Percent just means "per 100". 30 percent of 80 is 30 per 100, so 0.30 x 80 = 24. Turn the percent into a decimal and multiply.', 'Picture 100 small squares. 30 percent is 30 colored squares. Now scale the picture to 80 total squares.'] },
  ratio: { name: 'Ratios', lesson: 'l2', alts: ['A ratio is a recipe. 2 cups flour to 1 cup sugar. Want 6 cups of flour? Scale both sides by 3.', 'Write the ratio as a fraction, then multiply top and bottom by the same number. That keeps the recipe fair.'] },
  growth: { name: 'Growth', lesson: 'l2', alts: ['Growth by r percent means multiply by (1 + r). Each step multiplies again, so after n steps you multiply n times: start x (1 + r)^n.', 'Make a table. Year 0, year 1, year 2... Write the value each year. The pattern jumps out faster than the formula.'] },
  algebra: { name: 'Algebra', lesson: 'l3', alts: ['An equation is a balanced scale. Whatever you do to one side you must do to the other. Undo operations in the reverse order they were applied.', 'Ask: what happened to x? It was multiplied, then something was added. To free x, undo the adding first, then the multiplying.'] },
  function: { name: 'Functions', lesson: 'l4', alts: ['A function is a vending machine: press an input, get exactly one output. f(x) = 2x + 1 means "double it, then add one".', 'Make a two-column table: x on the left, f(x) on the right. Fill in a few rows and look at the pattern.'] },
  graph: { name: 'Graphs', lesson: 'l4', alts: ['A graph is a picture of that table. Each point is one row: (input, output). A line that goes up means the output grows when the input grows.', 'Slope is rise over run: how much it climbs for each step to the right. Intercept is where it starts when x is 0.'] },
  python: { name: 'Python basics', lesson: 'l5', alts: ['Python reads top to bottom. A variable is a name stuck to a value. A function is a named recipe you can reuse with different ingredients.', 'Trace it by hand: write each variable and its value after every line. That is exactly what Python does.'] },
  loops: { name: 'Loops', lesson: 'l6', alts: ['A loop is "do this again". A for loop does it a fixed number of times. Each pass updates the state, which is a time step.', 'Unroll the loop on paper: write out pass 1, pass 2, pass 3. Then see what the loop is doing for you.'] },
  simulation: { name: 'Simulation', lesson: 'l6', alts: ['A simulation is a loop that applies the rules to the state again and again and records what happens.', 'Model = rules. Simulation = running the rules over time. Same recipe, repeated, with every step written down.'] },
  probability: { name: 'Probability', lesson: 'l1', alts: ['Probability is favorable outcomes over all outcomes, when all are equally likely.', 'Imagine repeating it 1000 times. Probability is roughly how many of those 1000 look like your target.'] }
}

/* Concept graph. phase decides the column. tag links a node to mastery. suite links to an existing course. */
const GRAPH = {
  nodes: [
    { id: 'ratios', t: 'Ratios and percent', p: 1, tag: 'percent', sl: [['plot-twist', 'pizza']] }, { id: 'algebra', t: 'Algebra', p: 1, tag: 'algebra', sl: [['plot-twist', 'balance']] }, { id: 'functions', t: 'Functions and graphs', p: 1, tag: 'function', sl: [['plot-twist', 'line'], ['plot-twist', 'graphs']] },
    { id: 'python', t: 'Python', p: 1, tag: 'python', suite: 'CyberGuide/games/white-hat/index.html', sl: [['white-hat', 'py1'], ['white-hat', 'py2'], ['white-hat', 'py3']] }, { id: 'prob', t: 'Basic probability', p: 1, tag: 'probability', suite: 'MathGuide/games/plot-twist/index.html', sl: [['plot-twist', 'dice'], ['plot-twist', 'bayes']] },
    { id: 'systems', t: 'Systems and models', p: 1, tag: 'systems' }, { id: 'growth', t: 'Growth', p: 1, tag: 'growth', sl: [['plot-twist', 'growth']] }, { id: 'loops', t: 'Loops and simulation', p: 1, tag: 'simulation' },
    { id: 'feedback', t: 'Feedback loops', p: 2, suite: 'CircuitGuide/games/live-wire/index.html', sl: [['live-wire', 'feedback'], ['live-wire', 'pid'], ['bit-in-a-bug', 'feedback']] }, { id: 'stability', t: 'Stability', p: 2 }, { id: 'mechanics', t: 'Mechanics and energy', p: 2, suite: 'PhysicsGuide/games/escape-velocity/index.html', sl: [['escape-velocity', 'push'], ['escape-velocity', 'swing']] },
    { id: 'calc', t: 'Calculus ideas', p: 2, suite: 'MathGuide/games/plot-twist/index.html', sl: [['plot-twist', 'deriv']] }, { id: 'ode', t: 'Differential equations', p: 2 }, { id: 'numsim', t: 'Numerical simulation', p: 2 },
    { id: 'stats', t: 'Descriptive statistics', p: 3, suite: 'MathGuide/games/plot-twist/index.html', sl: [['plot-twist', 'stats'], ['plot-twist', 'pvalue']] }, { id: 'sampling', t: 'Sampling and bias', p: 3 }, { id: 'causal', t: 'Correlation vs causation', p: 3 }, { id: 'expdesign', t: 'Experimental design', p: 3 }, { id: 'bayes', t: 'Bayesian reasoning', p: 3, suite: 'MathGuide/games/plot-twist/index.html', sl: [['plot-twist', 'bayes']] },
    { id: 'neuro', t: 'Neuroscience', p: 4, suite: 'NeuroGuide/games/mind-the-gap/index.html', sl: [['mind-the-gap', 'neuron'], ['mind-the-gap', 'synapse']] }, { id: 'eeg', t: 'EEG and brain signals', p: 4, suite: 'NeuroGuide/games/mind-the-gap/index.html', sl: [['mind-the-gap', 'eegwhat'], ['mind-the-gap', 'bands']] }, { id: 'cellbio', t: 'Cell and molecular biology', p: 4, suite: 'BioChemGuide/games/bit-in-a-bug/index.html', sl: [['bit-in-a-bug', 'dna'], ['bit-in-a-bug', 'dogma']] }, { id: 'bioinf', t: 'Bioinformatics', p: 4 },
    { id: 'linalg', t: 'Linear algebra', p: 5, suite: 'MathGuide/games/plot-twist/index.html', sl: [['plot-twist', 'vectors'], ['plot-twist', 'matrix']] }, { id: 'ml', t: 'Machine learning', p: 5 }, { id: 'overfit', t: 'Overfitting and evaluation', p: 5 }, { id: 'nn', t: 'Neural networks', p: 5 }, { id: 'llm', t: 'LLM apps and RAG', p: 5 }, { id: 'apis', t: 'APIs and Git', p: 5, suite: 'CyberGuide/games/white-hat/index.html', sl: [['white-hat', 'jwt']] },
    { id: 'sensors', t: 'Sensors and calibration', p: 6, suite: 'CircuitGuide/games/live-wire/index.html', sl: [['live-wire', 'sensors']] }, { id: 'signal', t: 'Signal processing', p: 6, suite: 'PhysicsGuide/games/escape-velocity/index.html', sl: [['escape-velocity', 'filter'], ['mind-the-gap', 'fourier']] }, { id: 'mcu', t: 'Microcontrollers', p: 6, suite: 'CircuitGuide/games/live-wire/index.html', sl: [['live-wire', 'timers'], ['live-wire', 'firmware']] }, { id: 'daq', t: 'Data acquisition', p: 6, sl: [['live-wire', 'adc']] },
    { id: 'litrev', t: 'Literature review', p: 7 }, { id: 'hypo', t: 'Hypothesis and experiment', p: 7 }, { id: 'proto', t: 'Prototype and evaluation', p: 7 }, { id: 'repro', t: 'Reproducibility', p: 7, sl: [['white-hat', 'report']] }
  ],
  edges: [['ratios', 'growth'], ['algebra', 'functions'], ['functions', 'systems'], ['python', 'loops'], ['growth', 'loops'], ['systems', 'feedback'], ['loops', 'numsim'], ['feedback', 'stability'], ['functions', 'calc'], ['calc', 'ode'], ['ode', 'numsim'], ['mechanics', 'ode'],
    ['prob', 'stats'], ['stats', 'sampling'], ['sampling', 'causal'], ['causal', 'expdesign'], ['prob', 'bayes'], ['stats', 'neuro'], ['numsim', 'eeg'], ['stats', 'bioinf'], ['cellbio', 'bioinf'],
    ['linalg', 'ml'], ['stats', 'ml'], ['ml', 'overfit'], ['ml', 'nn'], ['python', 'apis'], ['apis', 'llm'], ['calc', 'nn'], ['ode', 'sensors'], ['sensors', 'daq'], ['signal', 'eeg'], ['mcu', 'daq'], ['signal', 'daq'],
    ['expdesign', 'hypo'], ['overfit', 'proto'], ['daq', 'proto'], ['litrev', 'hypo'], ['hypo', 'proto'], ['proto', 'repro'], ['neuro', 'litrev'], ['llm', 'litrev'], ['stability', 'sensors']]
}

/* Projects. Phase 1 projects are detailed. Later phases are idea cards. */
const PROJECTS = [
  { id: 'p1calc', phase: 1, title: 'Mathematical calculator', objective: 'Build a program that does arithmetic, percentages and unit conversions and explains each step.', arch: 'input -> parse -> compute -> format output (a function per operation)', req: ['Handles + - x / and percent', 'Rejects divide by zero with a clear message', 'Each operation is its own function', 'At least 5 test cases that you check by hand'], tasks: ['Write add, subtract, multiply, divide functions', 'Add a percent_of(p, n) function', 'Add a menu loop', 'Write 5 test cases and compare with hand results', 'Write a README explaining what it does'], starter: 'def percent_of(p, n):\n    return p / 100 * n\n\nprint(percent_of(30, 80))   # expect 24.0\n', eval: ['Does it match hand calculations?', 'What inputs break it?', 'Can someone else run it from the README?'] },
  { id: 'p1pop', phase: 1, title: 'Population growth model', objective: 'Simulate a population year by year and explain how the growth rate changes the curve.', arch: 'state: population | input: rate | rule: next = now + rate x now | output: list of values over time', req: ['A function growth(start, rate, years) that returns a list', 'Prints a table of year and population', 'Compare at least 3 growth rates', 'A paragraph explaining what the model ignores'], tasks: ['Do 5 years by hand first', 'Code growth()', 'Compare rates 2, 5 and 10 percent', 'Plot with matplotlib on your machine (python3 -m pip install matplotlib)', 'Write the limitations'], starter: 'def growth(start, rate, years):\n    pop = start\n    out = [pop]\n    for y in range(years):\n        pop = pop + rate * pop\n        out.append(pop)\n    return out\n\nprint(growth(100, 0.05, 5))\n', eval: ['Matches your hand calculation?', 'What happens to the model with a huge rate?', 'What real constraint is missing?'] },
  { id: 'p1graph', phase: 1, title: 'Interactive graph', objective: 'Make a plot where changing parameters changes the curve, and explain each parameter.', arch: 'parameters a, b -> function f(x) = a x + b -> list of points -> plot', req: ['At least 2 adjustable parameters', 'Plots 3 settings on the same axes', 'A written explanation of what each parameter does'], tasks: ['Write f(x, a, b)', 'Generate points for x from -10 to 10', 'Plot three settings', 'Try matplotlib sliders later or just rerun with new numbers', 'Explain slope and intercept in your own words'], starter: 'def f(x, a, b):\n    return a * x + b\n\nxs = list(range(-5, 6))\nprint([f(x, 2, 1) for x in xs])\n', eval: ['Can you predict the plot before you run it?', 'What does a negative slope look like?'] },
  { id: 'p1sim', phase: 1, title: 'Financial or resource growth simulation', objective: 'Model savings or a resource with growth AND withdrawals, and compare scenarios.', arch: 'state: balance | inputs: rate, monthly deposit, withdrawal | rule per month | output: balance history', req: ['Balance updated every month in a loop', 'Two or more scenarios compared', 'Assumptions written down', 'A statement of what could make the model wrong'], tasks: ['Write the rules on paper', 'Code the loop', 'Compare 2 scenarios', 'List assumptions', 'Say which assumption matters most and why'], starter: 'balance = 1000\nfor month in range(12):\n    balance = balance * 1.01 + 50\nprint(round(balance, 2))\n', eval: ['Which assumption changes the result the most?', 'Is any real-world effect missing (taxes, inflation, randomness)?'] },
  { id: 'p2thermo', phase: 2, idea: true, title: 'Thermostat simulation', objective: 'Simulate room temperature with a heater and a controller.' },
  { id: 'p2pop', phase: 2, idea: true, title: 'Population with resource limits', objective: 'Logistic growth with a carrying capacity.' },
  { id: 'p2feedback', phase: 2, idea: true, title: 'Build a feedback system', objective: 'Positive and negative feedback in one model.' },
  { id: 'p2delay', phase: 2, idea: true, title: 'System with delays', objective: 'Show how delay causes oscillation.' },
  { id: 'p3corr', phase: 3, idea: true, title: 'Misleading correlations', objective: 'Generate data where two things correlate for no causal reason.' },
  { id: 'p3exp', phase: 3, idea: true, title: 'Noisy experiment', objective: 'Simulate an experiment with measurement error.' },
  { id: 'p3public', phase: 3, idea: true, title: 'Analyze a public dataset', objective: 'Pick a real dataset, state a question, analyze, list limits.' },
  { id: 'p4data', phase: 4, idea: true, title: 'Specialization dataset analysis', objective: 'Analyze a public neuroscience or gene-expression dataset.' },
  { id: 'p4model', phase: 4, idea: true, title: 'Reproduce a simple published model', objective: 'Reproduce a small computational model from a paper.' },
  { id: 'p5predict', phase: 5, idea: true, title: 'Predictive model on scientific data', objective: 'Train, validate and test a model with a proper split.' },
  { id: 'p5compare', phase: 5, idea: true, title: 'Math model vs ML model', objective: 'Compare a mechanistic model with a machine-learning model.' },
  { id: 'p5rag', phase: 5, idea: true, title: 'Research assistant (RAG)', objective: 'Retrieve papers and extract evidence with citations.' },
  { id: 'p5app', phase: 5, idea: true, title: 'AI app with evaluation', objective: 'Ship an AI application with measurable evaluation criteria.' },
  { id: 'p6env', phase: 6, idea: true, title: 'Temperature and humidity monitor', objective: 'Sensor to data pipeline to plots.' },
  { id: 'p6anom', phase: 6, idea: true, title: 'Anomaly detection and measurement error', objective: 'Detect odd readings and study sensor error.' },
  { id: 'p7final', phase: 7, idea: true, title: 'Final research prototype', objective: 'Problem, literature review, question, hypothesis, architecture, method, prototype, evaluation, results, limits, reproducibility, future work.' }
]

const RESOURCES = [
  ['Complexity Explorer (modeling and complex systems)', 'https://www.complexityexplorer.org/', 'course'], ['MIT OpenCourseWare', 'https://ocw.mit.edu/', 'course'], ['Khan Academy', 'https://www.khanacademy.org/', 'course'], ['OpenStax (free textbooks)', 'https://openstax.org/', 'book'],
  ['Allen Brain Atlas portal', 'https://portal.brain-map.org/', 'dataset'], ['NCBI', 'https://www.ncbi.nlm.nih.gov/', 'dataset'], ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'papers'], ['Galaxy (bioinformatics)', 'https://galaxyproject.org/', 'tool']
]
