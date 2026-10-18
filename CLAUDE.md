# LearnSuite

Hub plus static, no-build, no-framework course sites. Deploy: GitHub Pages from `main`, repo root (`.nojekyll` present).

## Rules (do not break)
- COMMIT AND PUSH EVERYTHING TO MAIN, DO NOT CREATE NEW BRANCHES.
- Dont change the learning and teaching style, use the best gossip in town style to explain everything.
- Never use em dashes in text. Use a regular comma.
- Never rewrite whole files for small fixes. Edit only the changed block.
- Update CLAUDE.md and CODEMAP.md at the end of every build.

## Teaching voice
Best gossip in town: casual, direct, "okay so", "plot twist", "the tea". Short sentences, real numbers, define jargon the first time, vivid analogies, every concept linked to its neighbors. Reference voice: the Acheron 101 Part 2 "juicy version".

## Structure
- `index.html`: hub, reads each course's `data.js` for totals and localStorage for progress.
- `<Course>/index.html`: shell only. `style.css` theme tokens. `data.js` all content. `app.js` shared engine.
- Engine is identical across courses. Only `style.css` tokens, `data.js` and the logo/title change.
- `data.js` exports (global consts): `COURSE`, `TAGS`, `SECTIONS`, `ALL_CONCEPTS`.
- Concept fields: id, title, tags, chain (4 to 6), blurb, detail, memory, examTip, facts (4 to 7). Optional: tryTip, shortcut.
- Storage keys: bioguide_learned, physicsguide_learned, neuroguide_learned, mathguide_learned, circuitguide_learned, cyberguide_learned, tradeguide_learned.

## Course status
- BioChemGuide: done (64 concepts, 10 sections). Tied to the Acheron project.
- Others: not built yet. Flip `ready: true` in the hub `COURSES` array when a course ships.

## Validate
`node` script: load data.js, assert unique ids, required fields, chain 4 to 6, facts 4 to 7, tags exist in TAGS.
