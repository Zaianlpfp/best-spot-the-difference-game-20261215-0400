# Tiny Weather — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zaianlpfp/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zaianlpfp/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A hand-painted spot-the-difference game. Two near-identical pictures sit side
by side; **seven differences** are hiding in each scene. Click a difference on
either picture to ring it in gold on both, and clear the scene before the
clock runs out.

![Dawn at Gullhaven, mid-hunt: three differences found, four left](screenshots/1-dawn-at-gullhaven.jpg)

## The three scenes

1. **Dawn at Gullhaven** *(Gentle)* — a sunrise harbour: striped lighthouse,
   a sailboat with a painted sun, waking houses, and a cat supervising the pier.
2. **The Lantern Market** *(Tricky)* — three stalls under strings of festoon
   lights, piled with jars, fruit, dumpling baskets and paper lanterns.
3. **The Observatory of Tiny Weather** *(Keen-eyed)* — a hilltop observatory
   that keeps pet weather: a rain cloud over one sprout, snow over one pine,
   sunshine over the greenhouse, and a jar of fireflies by the path.

Every scene is painted procedurally in code (seeded, so the twins are
identical except where a detail deliberately changes) — no image assets,
no network, no build step.

## How to play

- **Click / tap** a difference on either picture. Found differences get a
  pulsing gold ring on both twins; the big counter shows how many remain.
- **Combos:** finds in a row are worth more (100, 125, 150…). A wrong click
  costs **5 seconds** and breaks the combo.
- **Brass lens:** a magnifying lens follows your mouse over either picture
  (toggle with the Lens button or `L`).
- **Hints:** 3 per scene (`H`) — a dashed ring circles the neighbourhood of
  a hiding difference.
- **Keyboard:** arrow keys move a crosshair, `Tab` switches picture,
  `Enter` guesses, `P` pauses, `M` mutes, `1`–`3` pick a scene on the map.
- Clear a scene to earn up to **three stars** (fewer slips, more stars);
  leftover daylight converts to bonus points. Progress is saved locally.
- All sound is synthesised with WebAudio: a music-box loop, chimes that rise
  with your combo, and a little fanfare for a cleared scene.

## Run it

Serve the `game/` folder with any static HTTP server and open it in a
desktop browser:

```sh
python3 -m http.server --directory game 8080
# then open http://localhost:8080
```

Hand-in (copies `game/` + `screenshots/` to `/output` and writes
`dossier.json` via the kit's `vendor/makefun-game.ts`):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

| File | Job |
| --- | --- |
| `game/index.html`, `game/style.css` | Page frame |
| `game/src/main.js` | Game engine: state, input, timer, lens, particles |
| `game/src/scenes.js` | The three scenes and their seven differences |
| `game/src/paint-harbour.js` | Level 1 painting |
| `game/src/paint-market.js` | Level 2 painting |
| `game/src/paint-observatory.js` | Level 3 painting |
| `game/src/paint-kit.js` | Shared brushes (sky, stars, clouds, cats…) |
| `game/src/hud.js` | Counter, dots, timer, markers, hint ring, lens frame |
| `game/src/screens.js` | Scene map and pause / win / lose overlays |
| `game/src/audio.js` | Synthesised WebAudio sound |
| `main.ts` | Hand-in program (Node 22) |
| `vendor/makefun-game.ts` | Kit dossier builder, unchanged |

Built by an AI agent for make.fun's “Make the best spot the difference game”
bounty, $100 in USDC. MIT licensed.
