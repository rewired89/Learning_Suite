# DEAD SIGNAL

Engineering escape adventure that teaches circuits and pins from zero, told in the LearnSuite gossip voice. Lives inside CircuitGuide as its first game.

## Play (no install)
Open `CircuitGuide/games.html` and press Play, or double-click `CircuitGuide/games/dead-signal/index.html`. Works offline from file://.

## Rebuild after editing the source
```
cd games-src/dead-signal
npm install
npm run build     (outputs to CircuitGuide/games/dead-signal, classic script so file:// works)
npm test
```

## How it is organized
- `src/game/lessons.ts`: the 8 Orientation Bench missions (gossip cards, quizzes, hints).
- `src/game/lessonlogic.ts`: pure rules and mistake explanations (loop, LED, multimeter, blink code, button).
- `src/components/Lessons.tsx`: mission screens (steps checklist, Signal banter, animated current, stars), trainer list, Field Guide and Help (H).
- `src/game/mission.ts`: story state, objectives, gates, save (browser-local).
- `src/game/electronics.ts`: the final wiring and program simulation.
- `src/game/RoomScene.ts`: the Phaser room. `src/components/GameUI.tsx`: HUD and story screens.

## Flow
Missions 1 to 4 (loop, conductors, LED, multimeter) unlock the maintenance panel. Missions 5 to 8 (pins, blink, button, bug hunt) unlock the controller workbench. Every wrong move is explained.
