# CODEMAP

| Path | Purpose |
|---|---|
| `index.html` | Hub. `COURSES` array (dir, key, color, ready). Fetches `data.js` text, evaluates in a `Function` to read `ALL_CONCEPTS.length`. |
| `.nojekyll` | Disables Jekyll on GitHub Pages. |
| `CLAUDE.md` | Rules and conventions. |
| `BioChemGuide/index.html` | Shell: header, sidebar, main, two scripts. |
| `BioChemGuide/style.css` | Tokens in `:root`, glow field, grid layout, cards, quiz, graph, breakpoints 720 and 440. |
| `BioChemGuide/data.js` | `COURSE`, `TAGS`, `SECTIONS`, `ALL_CONCEPTS`. All content. |
| `BioChemGuide/app.js` | Engine (source of truth, copied to every course). |
| `CyberGuide/*` | Same structure, `#bgCanvas data-mode="rain"`, cyan/magenta tokens, 98 concepts. |
| `TradeGuide/*` | Same structure, `.glow-field`, orange gradient tokens, 66 concepts, 13 sections. Educational only disclaimer in hero and footer. |
| `CircuitGuide/*` | Same structure, glow-field, indigo/amber tokens, 61 concepts, hands-on `tryTip`. |
| `MathGuide/*` | Same structure, glow-field background, orange-red/cyan tokens, 52 concepts, `shortcut` on every card. |
| `PhysicsGuide/*` | Same structure plus `particles.js` (starfield on `#starCanvas`: twinkle, drift, shooting stars, reduced-motion aware). Blue/cyan tokens, 85 concepts. |
| `NeuroGuide/*` | Same structure. Blue/violet tokens, `#bgCanvas` animated background, wave logo SVG, 75 concepts. |

## app.js map
- State: `learned` Set, `loadState`/`saveState` (try/catch, key `COURSE.key`).
- Helpers: `el`, `add`, `highlight`, `setMain`.
- Sidebar: `buildSidebar`, `markActive`, `refreshProgress`, `toggleLearned`.
- Cards: `makeCard` (lazy body), `buildBody`, `detailNode` (bullets, spacers).
- Views: `renderHome`, `renderSection`, `renderSearch` (>= 2 chars), `renderToday`, `renderGraph`.
- Today: `todaySeed`, `seededRandom`, `findRelatedConcept`, `buildQuiz`.
- Graph: `buildEdges` (title-phrase matching), force simulation, pointer drag/click, `cleanup` stops rAF, ResizeObserver, listeners.
- Background: `startBackground` (animated waves + drifting nodes, or binary rain when `data-mode="rain"`, on `#bgCanvas`, reads `--accent`/`--accent2`, respects reduced motion).
- Routing: hash. `#today`, `#graph`, `#s/<sectionId>`, `#c/<conceptId>`. `route()`, `go()`.

| `counts.js`, `tools/build-counts.js` | Generated per-course concept totals so the hub works from file:// without fetch. |
| `CircuitGuide/games.html`, `games-data.js` | Games page for the course, lists games with the concepts they teach (links to concept cards) and mission progress. |
| `CircuitGuide/games/dead-signal/` | Built DEAD SIGNAL game (generated, do not edit). |
| `games-src/dead-signal/` | DEAD SIGNAL source (Vite + React + Phaser). `src/game/lessons.ts` content, `lessonlogic.ts` rules, `src/components/Lessons.tsx` mission UI. |
| `games-src/dead-signal/src/game/mission.ts` `nextStop()` | Plain-words answer to "what do I do now?", drives the HUD line, the room arrow and the Help screen (H). |
| `games-shared/kit.js`, `kit.css` | Reusable mission kit for course games: cards stage, steps checklist with how-to text, result box, narrator banter, hints, stars, Field Guide, Help (H), save in localStorage. |
| `BioChemGuide/games.html`, `games-data.js` | BioChem games page, concept links and mission progress. | Gap-closing lessons live in `missions-gaps.js` (30 missions total).
| `BioChemGuide/games/bit-in-a-bug/` | BIT IN A BUG: `missions.js` (8 missions: atom, bonds, pH, polymers, DNA pairing, central dogma, folding, toggle switch sim) and `index.html`. | Gap-closing lessons live in `missions-gaps.js` (30 missions total).
| `games-shared/kit.js` mission flow | Home list, do stage (activity + steps + hints), done banner, tea stage (post-mission gossip cards + complete card), peek-at-tea modal. Mission fields: `job`, `intro`, `steps`, `tea`, `learned`, `hints`, `build(ctx)`. |
| `games-shared/kit.js` atmosphere | Dark-lab theme (kit.css block at the end): `startBackdrop` (stars + rings canvas, vignette, scanlines), `helix` (title DNA art), `music` (quiet drone, tied to mute), title screen (`cfg.titleLines/kicker/eyebrow/tagline/hook/features`), chapter story cards (`cfg.chapters`, seen list in save), HUD with sigil, chapter marker and progress meter. Theming: `cfg.theme:'gk-blue'` swaps all colors via CSS vars (`--acc-rgb`, `--d1..d11`, `--art1/2`); `cfg.art:'neuron'` swaps the title art; `cfg.fx` sets confetti emoji. |
| `games-shared/kit.js` quizzes | Opt-in `cfg.checks {bank, every, size}`: `runSet` quiz runner (multiple choice, `cmd` typed command checked by regex, `py` Python run by MiniPy), `quizView` (3 random questions after a lesson), `examView` (25 random questions from passed lessons, unlocked every N lessons), board rows and badges, save keys `quizzes` and `exams`. `codelab.js` editor accepts a `runner` option for non-Python languages. |
| `<Course>/games/<game>/quizbank.js` | Quiz banks for BIT IN A BUG, MIND THE GAP, ESCAPE VELOCITY, PLOT TWIST, PAPER TRADER: `GAME_QUIZ` with 5 questions per lesson id, loaded after missions and wired through `checks` in `index.html`. WHITE HAT uses `quizbank1-3.js` (`CYBER_QUIZ`). |
| `BioChemGuide/games/bit-in-a-bug/missions-more.js` | General-basics missions: periodic table, ionic bonds, balancing equations, cells, osmosis, enzymes, Punnett squares. | Gap-closing lessons live in `missions-gaps.js` (30 missions total).
| `BioChemGuide/games/bit-in-a-bug/missions-micro.js` | Microbiology chapter (`BIO_MICRO`): colony growth, plasmids, lac operon, promoter/RBS dials, feedback loops. | Gap-closing lessons live in `missions-gaps.js` (30 missions total).
| `NeuroGuide/games.html`, `games-data.js`, `games/mind-the-gap/` | NeuroGuide games page and MIND THE GAP (45 beginner neuroscience missions incl. an ions primer, plus a Words glossary modal in `missions.js` on the shared kit, blue theme `gk-blue`, neuron title art, narrator Axel). | Chapter 4 Brainwaves and EEG: eegwhat, bands, alpha, mu, artifacts, tentwenty (15 missions total). Chapter 5 Signal processing: sampling, fourier, spectro, dfilter, epoch, classify . Chapter 6 Electronics for BCI: ohm, divider, rc, opamp, inamp, adc, noise, safety . Chapter 7 Build your wearable: blueprint, chips, placement, power, layout, firmware, testing (45 missions total incl. 9 gap-closing lessons: transmitters, sleep, spatial, realtime, p300, ssvep, neurofeedback, itr, ethics)..
| `PhysicsGuide/games.html`, `games-data.js`, `games/escape-velocity/` | PhysicsGuide games page and ESCAPE VELOCITY (50 beginner physics missions: 16 in `missions.js` incl. the Quantum chapter, 34 gap-closing in `missions-g1.js`, `missions-g2.js`, `missions-g3.js` (globals `PHYS_G1`, `PHYS_G2`, `PHYS_G3`) on the shared kit, cyan theme `gk-cyan`, orbit title art, narrator Isaac). |
| `CircuitGuide/games/live-wire/`, second entry in `CircuitGuide/games-data.js` | LIVE WIRE (38 lessons in `missions-c1.js`, `missions-c2.js`, `missions-c3.js`, globals `CIRC_C1`, `CIRC_C2`, `CIRC_C3`; `quizbank.js`, `readlist.js`; kit theme `gk-indigo` in `games-shared/kit.css`; narrator Sparky). Dead Signal is untouched. |
| `MathGuide/games.html`, `games-data.js`, `games/plot-twist/` | MathGuide games page and PLOT TWIST (11 beginner math missions in `missions.js` on the shared kit, orange theme `gk-orange`, sunflower-spiral title art, narrator Pi). | Gap-closing lessons in `missions-gaps.js` (25 missions total).
| `games-shared/minipy.js`, `codelab.js` | `MiniPy.run(code,{inputs})` runs a Python subset offline (print, f-strings, lists, dicts, loops, def, comprehensions, errors with line numbers). `CodeLab.terminal({fs,home,cmds,onCommand})` simulated shell (pwd ls cd cat echo grep head tail wc sort uniq, pipes, custom commands). `CodeLab.editor({tasks,prelude,onPass,onFail})` task tabs, Run, expected output, hints, friendly error messages. |
| `CyberGuide/games.html`, `games-data.js`, `games/white-hat/` | CyberGuide games page and WHITE HAT (42 lessons in 7 levels (locked order, ORDER in index.html), quiz banks `quizbank1-3.js`, magenta theme `gk-magenta`, binary rain title art, narrator Null). |
| `TradeGuide/games.html`, `games-data.js`, `games/paper-trader/` | TradeGuide games page and PAPER TRADER (28 beginner trading and risk missions: 10 in `missions.js`, 18 gap-closing in `missions-gaps.js` (`TRADE_GAPS`), on the shared kit, gold theme `gk-gold`, candlestick title art, narrator Bear, permanent not-financial-advice disclaimer). |
| `index.html` (hub) `GAMES` | Games grid under the courses: one card per game with a direct link and mission progress read from each game's save key. Keep totals in sync with `games-data.js`. |
| `desktop-main.js`, `package.json`, `build-desktop.sh`, `.github/workflows/desktop.yml` | Electron desktop wrapper: window loads `index.html`, builder config packs the course folders and `games-shared` into a Linux `LearnSuite.AppImage`. |

| `tools/build-readlists.js`, `tools/readlist-queries.json`, `<game>/readlist.js` | Builds the Read and watch list (cards with no playable lesson, read link plus YouTube search link) shown by `cfg.readMore` in `games-shared/kit.js`. |
| `build-mac.sh`, `package.json` (`dist:mac`, `build.mac`), `.github/workflows/desktop.yml` (`mac` job) | macOS desktop app build: unsigned universal dmg `LearnSuite-mac.dmg`. |
| `today.js` | Hub "Today" picker: greeting, subjects, mood path, one small start with a timer. Data in `SUBJECTS` and `MOODS` at the top. Loaded by `index.html`, included in the desktop build. |
| `BuilderLab/` | Builder Lab program: `index.html`, `style.css`, `data-core.js` (phases, tags, graph, projects), `lessons-p1.js` (phase 1 weeks 1 and 2 lessons, `GEN` generators, `DIAG`), `app.js` (router, storage `builderlab_v1`, views, question engine). Hub card in `index.html`, subject in `today.js`, included in the desktop build via `package.json`. |
| `tools/build-suite-index.js`, `BuilderLab/suite-index.js` | Generated index of all game lessons and concept cards, used by Builder Lab to link to existing content. Kit deep link `#m/<lessonId>` in `games-shared/kit.js`. |
| `BuilderLab` coverage map | `COVERAGE` in `data-core.js` and the `#/coverage` view in `app.js`: reuse, built or gap per topic. Lessons l1 to l9 in `lessons-p1.js`, project `p1milestone` in `PROJECTS`. |
| `CLAUDE.md` top section `SESSION HANDOFF` | Where things stand, git rules, working notes and the LAST TASK for a new session. Update it at the end of every session. |
| `.github/workflows/desktop.yml` jobs | `linux` (AppImage + deb), `mac` (dmg), `release` (publishes the three files to release `app-latest`). |
| `CyberGuide/games/white-hat/gossip.js` | `CYBER_GOSSIP`: Science Gossip Professor layer (gossip, picture, think, tagged tea cards, curiosity vault, your turn) for shell, logs, perms, bash, py1, py2, py3. Merged over the missions in `index.html`. Kit support: `storyCard`, `thinkBits`, `vaultBits`, `vaultCard` in `games-shared/kit.js`, styles `.gk-gossip`, `.gk-ctag` in `kit.css`, save field `vault`. |
