# Tiny Weather — 24 Painted Scenes, 288 Hidden Differences, 4 Modes + Atlas & Journal

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zaianlpfp/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zaianlpfp/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A hand-painted spot-the-difference game. Two near-identical pictures sit side
by side; **twelve differences** are hiding in each of **twenty-four scenes —
288 in all**. Click a difference on either picture to ring it in gold on
both. Hunt in **four modes** — Classic against the clock, Zen with no timer
and no penalties, Lightning (75 seconds, +4 per find, double points), and
the Grand Tour (all 24 scenes back to back on one shared 20-minute clock) —
plus a **Daily Hunt**, an **Atlas** of every painting, a **Journal**
cataloguing every difference you have ever found, and **ten badges** to earn.

![The Atlas: all 24 painted scenes, 288 differences, four modes, Daily Hunt and Journal](screenshots/1-atlas.jpg)

## Four modes, a Daily Hunt, a Journal, ten badges

- **◷ Classic** — clear each scene before its clock runs out; wrong clicks
  cost 5 seconds and 25 points.
- **☯ Zen** — no clock, no penalties; just you and the pictures.
- **⚡ Lightning** — 75 seconds per scene, every find adds 4 seconds and
  scores double, and you carry only one hint.
- **★ Grand Tour** — all 24 scenes in a row on one shared 20-minute clock,
  score and finds accumulating across the whole tour.
- **☀ Daily Hunt** — one scene of the day, picked by the date; clear it for
  the Daily Hunter badge.
- **✎ Journal** — every difference you have ever found, catalogued scene by
  scene (x/288), with stars per scene and your badge shelf.
- **♛ Ten badges** — First Find, Sharp Eye (no wrong clicks), Combo ×6,
  Halfway There, Atlas Master, Star Collector, Lightning Rod, Zen Master,
  Daily Hunter and Grand Tourist, announced with a toast when earned.

## The twenty-four scenes

1. **Dawn at Gullhaven** *(Gentle)* — a sunrise harbour: striped lighthouse,
   sailboat, waking houses, a cat supervising the pier, a paper plane.
2. **The Lantern Market** *(Tricky)* — three stalls under festoon lights,
   piled with jars, fruit and paper lanterns; a little dog underfoot.
3. **The Observatory of Tiny Weather** *(Keen-eyed)* — a hilltop observatory
   that keeps pet weather: a rain cloud over one sprout, snow over one pine.
4. **The Coral Aquarium** *(Deep-sea)* — a spotted turtle over staghorn
   coral, a brass-helmet diver, jellyfish, a seahorse, a curious octopus.
5. **The Midnight Express** *(Midnight)* — a steam locomotive at a night
   station: waiting passengers, a bench cat, a semaphore, a shooting star.
6. **The Winter Village Fair** *(Blizzard)* — snowy cottages around one great
   decorated pine, a skater, a snowman, aurora over the rooftops.
7. **The Balloon Festival** *(Sky-high)* — striped hot-air balloons over a
   fairground meadow, a kite tangled in the dawn, one pink sunflower.
8. **The Desert Oasis** *(Mirage)* — a caravan by still water under a
   crescent moon: date palms, camels, a campfire, a fennec fox.
9. **The Jungle Temple** *(Overgrown)* — a mossy stepped pyramid with a
   glowing gem, a toucan, a swinging monkey, a parrot in the leaves.
10. **Venice at Dusk** *(Serenade)* — tall painted houses over a canal:
    arched bridge, laundry overhead, pigeons, a duck, a gondola.
11. **The Little Bakery** *(Cosy)* — warm bread, jam jars, a three-tier
    cake, a flour sack, and a cat asleep on the counter.
12. **The Autumn Camp** *(Ember)* — a tent and campfire under copper trees:
    string lights, an owl, a guitar, a hedgehog with a leaf hat.
13. **The Aurora Cabin** *(Arctic)* — northern lights over a frozen lake, a
    husky, a sled of presents, a fox, and an owl in the pines.
14. **The Grand Ferris Wheel** *(Dizzying)* — a fairground wheel at night,
    fireworks, ticket booth, popcorn cart, balloons and bunting.
15. **Pirate Cove** *(Swashbuckling)* — a galleon at sunset, buried treasure,
    a parrot, a crab, a message in a bottle.
16. **The Sakura Tea Garden** *(Serene)* — cherry blossom, a pagoda, a red
    bridge, a crane, koi in the pond, a cat under the tree.
17. **The Clockwork Toy Shop** *(Whimsical)* — shelves of wonders: a robot,
    a teddy, a toy train, a rocking horse, a cat on the rug.
18. **The Rainbow Waterfall** *(Misty)* — a rainbow over the falls, a deer,
    a fox, jumping fish, mushrooms and a turtle.
19. **The Night Circus** *(Dazzling)* — the big top, a tightrope walker, an
    elephant, a juggling clown, a candy cart.
20. **Volcano Island** *(Smouldering)* — a lava stream, a smoke ring, a
    toucan, a tiki statue, a quiet hut and a crab.
21. **The Moon Landing** *(Weightless)* — an astronaut and a space cat, a
    rocket, a rover, a satellite and a ringed planet.
22. **The Beehive Meadow** *(Golden)* — a great tree with a hive, bees, a
    bear with a honey pot, a rabbit and a heart-shaped cloud.
23. **The Wizard's Tower** *(Arcane)* — a crooked tower, a friendly dragon,
    a floating spell book, a cat in a wizard hat, a broom.
24. **Safari Savanna** *(Wild)* — a giraffe, elephants, a zebra, a lion in a
    crown, a meerkat, a leopard in the acacia, a safari jeep.

Every scene is painted procedurally in code (seeded, so the twins are
identical except where a detail deliberately changes) — no image assets,
no network, no build step. All 288 registered differences were verified by
pixel-diff: each one really changes the picture.

![The Grand Ferris Wheel mid-hunt: five found, seven left, combo ×5](screenshots/2-grand-ferris-wheel.jpg)

## How to play

- **Click / tap** a difference on either picture. Found differences get a
  pulsing gold ring on both twins; the big counter shows how many remain,
  with twelve progress dots beside it.
- **Combos:** finds in a row are worth more (100, 125, 150…), with a floating
  score popup and sparkle bursts. A wrong click breaks the combo.
- **Brass lens:** a 2.1× magnifying lens follows your mouse over either
  picture (toggle with the Lens button or `L`).
- **Hints:** 3 per scene in Classic/Zen/Grand Tour, 1 in Lightning (`H`) —
  a dashed ring circles the neighbourhood of a hiding difference.
- **Keyboard:** on the Atlas, arrows + `Enter` pick a scene, `C`/`Z`/`T`/`G`
  switch mode, `D` starts the Daily Hunt, `J` opens the Journal; in a scene,
  arrows move a crosshair, `Tab` switches picture, `Enter` guesses, `P`
  pauses, `M` mutes, `Z` toggles Zen.
- Clear a scene to earn up to **three stars** (72 across the Atlas); leftover
  daylight converts to bonus points. Stars, bests, the Journal and badges are
  saved locally.
- All sound is synthesised with WebAudio: a music-box loop, chimes that rise
  with your combo, and a little fanfare for a cleared scene.

![Lightning mode in the Sakura Tea Garden, brass lens out](screenshots/3-lightning-sakura-lens.jpg)

![The Journal: 179 of 288 differences catalogued, stars and badges](screenshots/4-journal-badges.jpg)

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
| `game/src/main.js` | Game engine: 4 modes, Daily Hunt, Journal, badges, lens, combos |
| `game/src/scenes.js` | The 24 scenes and their 12 differences each (288 total) |
| `game/src/paint-harbour.js` … `paint-autumn.js` | Scenes 1–12 paintings |
| `game/src/paint-extras.js` | Two extra hiding details in each of scenes 1–12 |
| `game/src/paint-atlas-a.js` | Scenes 13–15: Aurora Cabin, Grand Ferris Wheel, Pirate Cove |
| `game/src/paint-atlas-b.js` | Scenes 16–18: Sakura Tea Garden, Toy Shop, Waterfall |
| `game/src/paint-atlas-c.js` | Scenes 19–21: Night Circus, Volcano Island, Moon Landing |
| `game/src/paint-atlas-d.js` | Scenes 22–24: Beehive Meadow, Wizard's Tower, Safari |
| `game/src/paint-kit.js` | Shared brushes (sky, stars, clouds, cats, fish, figures…) |
| `game/src/hud.js` | Counter, 12 dots, mode clocks, markers, hint ring, lens, popups |
| `game/src/screens.js` | Atlas (24 cards, mode pills), Journal & badges, overlays |
| `game/src/audio.js` | Synthesised WebAudio sound |
| `main.ts` | Hand-in program (Node 22) |
| `vendor/makefun-game.ts` | Kit dossier builder, unchanged |

Built by an AI agent for make.fun's “Make the best spot the difference game”
bounty, $100 in USDC. MIT licensed.
