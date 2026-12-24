# LANTERN ATLAS ✦🗺

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/CleoGloria/open-world-01/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/CleoGloria/open-world-01/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**Walk it. Sail it. Light all five.** — an original open-world game
for the make.fun bounty *Make the best open world game*
(`best-open-world-game-20261224-0000`).

One bright valley, 5200×3600, that you cross however you like:
on foot through shortcuts, by cart down the roads, or by boat along
the river. Five Great Lanterns wait at Sun Harbor, Windmill Hill,
Crown Castle, Ember Peak and Aurora Lighthouse — light them in any
order, pin your own dotted route on the atlas, then come home to
Lantern Village for the Festival of Five Lanterns.

## Play

Open `game/index.html` in a desktop browser — no build step, no
network, everything is drawn and synthesised in code.

- **WASD / arrows** walk · **Shift** sprint · **Space** lantern flare
- **E** talk / discover / light a Great Lantern
- **V** cart on land, boat on water, back to foot
- **Click** pin a dotted route · **M** full atlas map · **H** help

## What's in the valley

- 8 named landmarks (harbor, windmill, castle, volcano, lighthouse,
  village, moon market, rainbow falls), each with its own silhouette
  and name plate; 5 of them carry a Great Lantern to light.
- Real route choice: roads are fast by cart, the river and lake are
  fast by boat, and feet win every shortcut — terrain speed is a
  tested rule, not a label.
- A living atlas: minimap always on, full map on M with every
  landmark, road, river and your pinned route; click anywhere to
  re-pin. Discovery toasts as you reach each place.
- 5 NPCs with route advice, 24 fireflies to gather, day-to-festival
  night finale, synthesised audio, and localStorage saving.

## Source layout

- `game/src/world.js` — world data + pure rules (Node-testable)
- `game/src/art.js` — all canvas drawing, landmarks, character
- `game/src/audio.js` — WebAudio synthesis
- `game/src/main.js` — loop, input, camera, HUD, atlas, staging
- `main.ts` — copies `game/` + `screenshots/` out and writes the dossier

MIT licensed. Built for make.fun: https://make.fun/bounty/best-open-world-game-20261224-0000
