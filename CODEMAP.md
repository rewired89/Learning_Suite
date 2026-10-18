# CODEMAP

| Path | Purpose |
|---|---|
| `index.html` | Hub. `COURSES` array (dir, key, color, ready). Fetches `data.js` text, evaluates in a `Function` to read `ALL_CONCEPTS.length`. |
| `.nojekyll` | Disables Jekyll on GitHub Pages. |
| `CLAUDE.md` | Rules and conventions. |
| `BioChemGuide/index.html` | Shell: header, sidebar, main, two scripts. |
| `BioChemGuide/style.css` | Tokens in `:root`, glow field, grid layout, cards, quiz, graph, breakpoints 720 and 440. |
| `BioChemGuide/data.js` | `COURSE`, `TAGS`, `SECTIONS`, `ALL_CONCEPTS`. All content. |
| `BioChemGuide/app.js` | Engine. |

## app.js map
- State: `learned` Set, `loadState`/`saveState` (try/catch, key `COURSE.key`).
- Helpers: `el`, `add`, `highlight`, `setMain`.
- Sidebar: `buildSidebar`, `markActive`, `refreshProgress`, `toggleLearned`.
- Cards: `makeCard` (lazy body), `buildBody`, `detailNode` (bullets, spacers).
- Views: `renderHome`, `renderSection`, `renderSearch` (>= 2 chars), `renderToday`, `renderGraph`.
- Today: `todaySeed`, `seededRandom`, `findRelatedConcept`, `buildQuiz`.
- Graph: `buildEdges` (title-phrase matching), force simulation, pointer drag/click, `cleanup` stops rAF, ResizeObserver, listeners.
- Routing: hash. `#today`, `#graph`, `#s/<sectionId>`, `#c/<conceptId>`. `route()`, `go()`.
