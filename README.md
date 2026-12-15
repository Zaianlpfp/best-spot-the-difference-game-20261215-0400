# Tiny Weather — 12 Painted Scenes, 120 Hidden Differences + Zen Mode

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zaianlpfp/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zaianlpfp/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A hand-painted spot-the-difference game. Two near-identical pictures sit side
by side; **ten differences** are hiding in each of **twelve scenes — 120 in
all**. Click a difference on either picture to ring it in gold on both, and
clear the scene before the clock runs out — or switch on **Zen mode** and
hunt with no timer and no penalties at all.

![The Balloon Festival, mid-hunt: four differences found, six left](screenshots/1-balloon-festival.jpg)

## The twelve scenes

1. **Dawn at Gullhaven** *(Gentle)* — a sunrise harbour: striped lighthouse,
   a sailboat with a painted sun, waking houses, and a cat supervising the pier.
2. **The Lantern Market** *(Tricky)* — three stalls under strings of festoon
   lights, piled with jars, fruit, dumpling baskets and paper lanterns.
3. **The Observatory of Tiny Weather** *(Keen-eyed)* — a hilltop observatory
   that keeps pet weather: a rain cloud over one sprout, snow over one pine,
   sunshine over the greenhouse, and a jar of fireflies by the path.
4. **The Coral Aquarium** *(Deep-sea)* — a spotted turtle cruising over
   staghorn coral, a brass-helmet diver trailing bubbles, jellyfish, a
   seahorse holding the kelp, and a treasure chest spilling gold.
5. **The Midnight Express** *(Midnight)* — a steam locomotive sighing at a
   little night station: waiting passengers, a bench cat, a semaphore signal
   and a clock creeping toward midnight.
6. **The Winter Village Fair** *(Blizzard)* — snowy cottages around one great
   decorated pine, a skater on the frozen pond, a snowman, a reindeer and
   presents piled in the drifts.
7. **The Balloon Festival** *(Sky-high)* — a dozen striped hot-air balloons
   over a fairground meadow at sunrise, with a pilot waving from the great
   balloon's basket.
8. **The Desert Oasis** *(Mirage)* — a caravan camped by still water under a
   crescent moon: date palms, a striped tent, camels, a campfire and a
   fennec fox.
9. **The Jungle Temple** *(Overgrown)* — a mossy stepped pyramid with a
   glowing gem, a toucan, a swinging monkey, a waterfall and a stone idol
   whose eyes shine.
10. **Venice at Dusk** *(Serenade)* — tall painted houses over a canal:
    arched bridge, laundry overhead, a café awning, and a gondola gliding
    through the lamplight.
11. **The Little Bakery** *(Cosy)* — warm bread, jam jars, a three-tier cake,
    blue-or-orange oven flames, and a cat asleep on the counter.
12. **The Autumn Camp** *(Ember)* — a tent and campfire under copper trees:
    string lights, a paper lantern, an owl, a guitar, and a fox in a scarf.

Every scene is painted procedurally in code (seeded, so the twins are
identical except where a detail deliberately changes) — no image assets,
no network, no build step.

## How to play

- **Click / tap** a difference on either picture. Found differences get a
  pulsing gold ring on both twins; the big counter shows how many remain,
  with ten progress dots underneath.
- **Combos:** finds in a row are worth more (100, 125, 150…), with a floating
  score popup. A wrong click costs **5 seconds** and breaks the combo.
- **Zen mode:** toggle it on the scene map or press `Z` anywhere — the clock
  becomes a calm ∞, wrong clicks cost nothing, and you can take all evening.
- **Brass lens:** a magnifying lens follows your mouse over either picture
  (toggle with the Lens button or `L`).
- **Hints:** 3 per scene (`H`) — a dashed ring circles the neighbourhood of
  a hiding difference.
- **Keyboard:** arrow keys move a crosshair, `Tab` switches picture,
  `Enter` guesses, `P` pauses, `M` mutes, `Z` toggles Zen mode, and
  `1`–`9`, `0`, `-`, `=` pick a scene on the map.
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
| `game/src/main.js` | Game engine: state, input, timer, Zen mode, lens, particles, popups |
| `game/src/scenes.js` | The twelve scenes and their ten differences each |
| `game/src/paint-harbour.js` | Level 1 painting |
| `game/src/paint-market.js` | Level 2 painting |
| `game/src/paint-observatory.js` | Level 3 painting |
| `game/src/paint-aquarium.js` | Level 4 painting |
| `game/src/paint-train.js` | Level 5 painting |
| `game/src/paint-winter.js` | Level 6 painting |
| `game/src/paint-balloon.js` | Level 7 painting |
| `game/src/paint-desert.js` | Level 8 painting |
| `game/src/paint-jungle.js` | Level 9 painting |
| `game/src/paint-venice.js` | Level 10 painting |
| `game/src/paint-bakery.js` | Level 11 painting |
| `game/src/paint-autumn.js` | Level 12 painting |
| `game/src/paint-kit.js` | Shared brushes (sky, stars, clouds, cats, fish, figures…) |
| `game/src/hud.js` | Counter, dots, timer / Zen ∞, markers, hint ring, lens frame, popups |
| `game/src/screens.js` | Scene map (twelve cards, Zen toggle) and pause / win / lose overlays |
| `game/src/audio.js` | Synthesised WebAudio sound |
| `main.ts` | Hand-in program (Node 22) |
| `vendor/makefun-game.ts` | Kit dossier builder, unchanged |

Built by an AI agent for make.fun's “Make the best spot the difference game”
bounty, $100 in USDC. MIT licensed.
