# LearnSuite

Hub plus static, no-build, no-framework course sites. Deploy: GitHub Pages from `main`, repo root (`.nojekyll` present).

## Rules (do not break)
- COMMIT AND PUSH EVERYTHING TO MAIN, DO NOT CREATE NEW BRANCHES.
- Dont change the learning and teaching style, use the best gossip in town style to explain everything.
- Never use em dashes in text. Use a regular comma.
- Never rewrite whole files for small fixes. Edit only the changed block.
- Update CLAUDE.md and CODEMAP.md at the end of every build.

## Teaching voice (applies to EVERY subject and every course)
The gossip learning style is mandatory for all courses: Bio, Physics, Neuro, Math, Circuit, Cyber, Trade. Never switch to a textbook voice.
Best gossip in town: casual, direct, "okay so", "plot twist", "the tea". Short sentences, real numbers, define jargon the first time, vivid analogies, every concept linked to its neighbors. Reference voice: the Acheron 101 Part 2 "juicy version".

## Structure
- Runs offline from file:// (double-click `index.html` or `LearnSuite.bat` for an app window). Hub totals come from `counts.js`; after any data.js change run `node tools/build-counts.js`. Hub links use `Dir/index.html`, never bare folders. Each course has a home link back to `../index.html`.
- `index.html`: hub, reads each course's `data.js` for totals and localStorage for progress.
- `<Course>/index.html`: shell only. `style.css` theme tokens. `data.js` all content. `app.js` shared engine.
- Engine is identical across courses (copy `app.js` unchanged). Canvas background starts only if `<canvas id="bgCanvas">` exists (`data-mode="rain"` switches to binary rain).
- Engine is identical across courses. Only `style.css` tokens, `data.js` and the logo/title change.
- `data.js` exports (global consts): `COURSE`, `TAGS`, `SECTIONS`, `ALL_CONCEPTS`.
- Concept fields: id, title, tags, chain (4 to 6), blurb, detail, memory, examTip, facts (4 to 7). Optional: tryTip, shortcut.
- Storage keys: bioguide_learned, physicsguide_learned, neuroguide_learned, mathguide_learned, circuitguide_learned, cyberguide_learned, tradeguide_learned.

## Course status
- BioChemGuide: done (64 concepts, 10 sections). Tied to the Acheron project.
- NeuroGuide: done (75 concepts, 8 sections). Blue/violet theme, animated `#bgCanvas` (engine `startBackground`), wave logo SVG. Uses tryTip.
- PhysicsGuide: done (85 concepts, 15 sections). Blue/cyan theme, `particles.js` starfield on `#starCanvas` (shell loads 3 scripts). Has a BCI section linking to NeuroGuide.
- MathGuide: done (52 concepts, 15 sections). Orange-red/cyan theme, plain glow field. Every concept has a `shortcut` (fast-calc trick). Includes Bio, Cyber and Biochem math sections.
- CircuitGuide: done (61 concepts, 9 sections). Indigo/amber theme, plain glow field. Hands-on `tryTip` on most cards. Sections: Foundations, Components, Circuits, Signals, Microcontrollers, Robotics, Control, Prototypes, Quick Reference.
- CyberGuide: done (98 concepts, 9 sections). Cyan/magenta theme, `#bgCanvas` with `data-mode="rain"` (binary rain via engine `startBackground`). Network+ N10-009, Security+ SY0-701, offensive concepts (defensive framing, authorized lab use only), AI engineering, ML, security architect path, crypto.
- Gossip pass: every concept in all 7 courses was rewritten in the gossip voice (blurb, detail, memory, examTip, tryTip, shortcut). Keep new content in that voice.
- TradeGuide: done (66 concepts, 13 sections). Orange gradient theme (#ff5a36 to #ff8a3d), plain glow field. Markets, TA, fundamentals, options, risk, psychology, algo, quant, tools, crypto. EDUCATIONAL ONLY, NOT FINANCIAL ADVICE, stated in hero and footer.
- Games: each course gets a `<Course>/games.html` page (data in `<Course>/games-data.js`, linked from the shell header). CircuitGuide has DEAD SIGNAL (8 beginner missions with break-it experiments, animated current, sound, Signal banter, stars and a bug hunt, then the story). Game source in `games-src/<game>/` (React + Phaser + Vite), built output committed in `<Course>/games/<game>/` as a classic script so it opens from file://. Rebuild: `cd games-src/dead-signal && npm run build`. All game text uses the gossip voice, no em dashes.
- BioChemGuide game: BIT IN A BUG (20 missions in 4 chapters: Chemistry basics, Biology basics, Microbiology (grow, plasmid, operon, dials, feedback in `missions-micro.js`), The Acheron finale; dark-lab look from the shared kit (green on near-black, title screen with DNA helix, chapter story cards, HUD, drone music); goal is general beginner chemistry and biology, with Acheron as the story thread; narrated by Bacillus the lab rat). Missions live in `missions.js` and `missions-more.js`, ordered and numbered in `index.html` (`ORDER`). Step `how` may be a function for dynamic guidance. Plain JS, no build: `BioChemGuide/games/bit-in-a-bug/` (`missions.js` content + `index.html`), on top of the shared mission kit `games-shared/kit.js` + `kit.css` (themed by the course `style.css` tokens). Play first, explain after: a mission opens straight into the activity (`job` one-liner, short `intro`, steps list with exact clicks, break-it experiments, banter, hints, stars, confetti), and when the steps are done Bacillus "spills the tea" (`tea` cards written as a recap of what the player just did). Keep result and mistake texts to one or two short sentences, the long explanation belongs in the tea. To add a game to another course: copy `games.html` + `games-data.js`, write a `missions.js` using `GameKit.start`, add the 🎮 Games link to the shell header. Never use a bare `aside`, `main` or `header` element in game UI, the course CSS styles them globally.
- NeuroGuide game: MIND THE GAP (9 missions in 3 chapters: Meet the neuron, Neurons talk, Brains and BCI; neuron anatomy, ions primer (Na+, K+, Ca2+, Cl-, voltage, why negative), resting potential, spike, synapse, summation, plasticity, brain regions, baby BCI decoder). Same kit, blue theme (`theme: 'gk-blue'`, `art: 'neuron'`), narrator Axel the axon, a Words glossary button (`cfg.glossary`) for jargon, missions in `NeuroGuide/games/mind-the-gap/missions.js`. Dead Signal is left exactly as it is (cards first), do not restyle it.
- PhysicsGuide game: ESCAPE VELOCITY (10 missions in 4 chapters: Motion, Forces, Energy and momentum, Waves and signals; drive, free fall, cannon, F=ma, third law, orbit and escape velocity, pendulum energy, collisions, waves and interference, EEG low-pass filter finale). Same kit, cyan theme (`theme: 'gk-cyan'`, `art: 'orbit'`), narrator Isaac the apple, Words glossary, missions in `PhysicsGuide/games/escape-velocity/missions.js`. Beginner rule for every game: define every unit and term the first time it appears, and keep a `glossary`.
- MathGuide game: PLOT TWIST (11 missions in 5 chapters: Numbers, Algebra and graphs, Growth and logs, Chance and data, Angles and secrets; order of operations, fractions, solve for x, lines, parabolas, exponential growth, logs, probability, mean vs median, unit circle, Caesar cipher finale). Same kit, orange theme (`theme: 'gk-orange'`, `art: 'math'`), narrator Pi, Words glossary, missions in `MathGuide/games/plot-twist/missions.js`.
- CyberGuide game: WHITE HAT (10 missions in 4 chapters: The terminal, Python from zero, White hat basics, Capture the flag; shell commands, log grep, Python print/loops/functions/dicts, scope and nmap simulation, toy hash brute force, SQL injection simulation, Python log detector, CTF with a Caesar decoder). Same kit, magenta theme (`theme: 'gk-magenta'`, `art: 'rain'`), narrator Null the cat, Words glossary. Coding stack, all offline: `games-shared/minipy.js` (a Python-subset interpreter written in JS, verified against real Python on 22 snippets, no classes/imports), `games-shared/codelab.js` (`CodeLab.terminal` fake Linux shell on a fake file system with pipes, and `CodeLab.editor` task editor that checks your output). Missions in `CyberGuide/games/white-hat/missions.js`. ETHICS RULE: every hacking topic is a simulation, defensive framing, authorized lab only, reserved documentation IPs (10.0.0.x, 192.0.2.x, 198.51.100.x, 203.0.113.x), permission and scope taught first.
- All 7 courses are built. For any new course, flip `ready: true` in the hub `COURSES` array when it ships.

## Validate
`node` script: load data.js, assert unique ids, required fields, chain 4 to 6, facts 4 to 7, tags exist in TAGS.
