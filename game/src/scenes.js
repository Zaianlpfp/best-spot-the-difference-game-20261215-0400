// scenes.js — the twelve Tiny Weather scenes and their ten hidden
// differences each (120 in all). Coordinates live on the 600x540
// painting stage; `r` is the forgiving click radius around the
// changed detail, and `label` is what the game whispers when you
// find it.

import { paintHarbour } from "./paint-harbour.js";
import { paintMarket } from "./paint-market.js";
import { paintObservatory } from "./paint-observatory.js";
import { paintAquarium } from "./paint-aquarium.js";
import { paintTrain } from "./paint-train.js";
import { paintWinter } from "./paint-winter.js";
import { paintBalloon } from "./paint-balloon.js";
import { paintDesert } from "./paint-desert.js";
import { paintJungle } from "./paint-jungle.js";
import { paintVenice } from "./paint-venice.js";
import { paintBakery } from "./paint-bakery.js";
import { paintAutumn } from "./paint-autumn.js";

export const SCENES = [
  {
    id: "gullhaven",
    title: "Dawn at Gullhaven",
    subtitle: "A harbour waking up",
    difficulty: "Gentle",
    timeLimit: 240,
    paint: paintHarbour,
    accent: "#ffb36b",
    differences: [
      { id: "lamp", x: 78, y: 116, r: 34, label: "The lighthouse lamp changed colour" },
      { id: "gull", x: 362, y: 104, r: 30, label: "One gull flew away" },
      { id: "smoke", x: 528, y: 188, r: 30, label: "The chimney smoke vanished" },
      { id: "pennant", x: 246, y: 190, r: 30, label: "The mast pennant changed colour" },
      { id: "window", x: 512, y: 296, r: 28, label: "A house window went dark" },
      { id: "sail-sun", x: 262, y: 300, r: 34, label: "The sun emblem left the sail" },
      { id: "porthole", x: 254, y: 410, r: 27, label: "A porthole went dark" },
      { id: "bunting", x: 366, y: 437, r: 28, label: "One bunting flag turned pink" },
      { id: "buoy", x: 390, y: 442, r: 32, label: "The buoy slipped its mooring" },
      { id: "cat", x: 140, y: 488, r: 34, label: "The harbour cat wandered off" },
    ],
  },
  {
    id: "lantern-market",
    title: "The Lantern Market",
    subtitle: "Three stalls, a hundred lights",
    difficulty: "Tricky",
    timeLimit: 225,
    paint: paintMarket,
    accent: "#ff8a7a",
    differences: [
      { id: "moon", x: 520, y: 70, r: 36, label: "The moon changed its phase" },
      { id: "sign", x: 312, y: 218, r: 34, label: "The stall sign swapped moon for star" },
      { id: "balloon", x: 88, y: 246, r: 32, label: "A balloon escaped the bunch" },
      { id: "cat-tail", x: 530, y: 242, r: 34, label: "The market cat lifted its tail" },
      { id: "awning", x: 346, y: 284, r: 32, label: "One awning stripe changed colour" },
      { id: "lantern", x: 118, y: 340, r: 32, label: "A paper lantern changed colour" },
      { id: "bowls", x: 364, y: 398, r: 27, label: "The top bowl turned violet" },
      { id: "jar", x: 84, y: 404, r: 34, label: "Oranges became plums" },
      { id: "cloth", x: 466, y: 410, r: 27, label: "A bolt of cloth turned pink" },
      { id: "pears", x: 51, y: 470, r: 30, label: "The pears became apples" },
    ],
  },
  {
    id: "tiny-weather",
    title: "The Observatory of Tiny Weather",
    subtitle: "Pet clouds and a firefly jar",
    difficulty: "Keen-eyed",
    timeLimit: 210,
    paint: paintObservatory,
    accent: "#7ae0c8",
    differences: [
      { id: "aurora", x: 320, y: 52, r: 38, label: "A violet aurora ribbon faded" },
      { id: "moon", x: 74, y: 78, r: 32, label: "The moon turned its horns" },
      { id: "star", x: 508, y: 98, r: 32, label: "A constellation star went out" },
      { id: "telescope", x: 338, y: 252, r: 38, label: "The telescope lowered its aim" },
      { id: "owl", x: 128, y: 292, r: 34, label: "The owl fell asleep" },
      { id: "bloom", x: 540, y: 356, r: 34, label: "The sunflower became a moonflower" },
      { id: "tower-window", x: 290, y: 408, r: 27, label: "A tower window went dark" },
      { id: "rain-snow", x: 96, y: 426, r: 36, label: "The pet cloud turned rain to snow" },
      { id: "fireflies", x: 352, y: 486, r: 34, label: "The fireflies left their jar" },
      { id: "mushroom", x: 88, y: 492, r: 28, label: "The big mushroom turned violet" },
    ],
  },
  {
    id: "coral-aquarium",
    title: "The Coral Aquarium",
    subtitle: "A turtle, a diver and buried gold",
    difficulty: "Deep-sea",
    timeLimit: 225,
    paint: paintAquarium,
    accent: "#63e0d8",
    differences: [
      { id: "bubbles", x: 146, y: 58, r: 36, label: "The diver's bubbles stopped" },
      { id: "jellyfish", x: 492, y: 96, r: 36, label: "The jellyfish turned blue" },
      { id: "turtle", x: 306, y: 146, r: 40, label: "The turtle lost its shell spots" },
      { id: "angelfish", x: 212, y: 270, r: 34, label: "One angelfish slipped away" },
      { id: "seahorse", x: 540, y: 268, r: 34, label: "The seahorse turned pink" },
      { id: "coral", x: 92, y: 412, r: 40, label: "The staghorn coral turned orange" },
      { id: "clownfish", x: 478, y: 420, r: 32, label: "The clownfish turned teal" },
      { id: "gem", x: 394, y: 440, r: 30, label: "The ruby became an emerald" },
      { id: "clam", x: 150, y: 488, r: 34, label: "The clam shut on its pearl" },
      { id: "starfish", x: 252, y: 502, r: 28, label: "The starfish turned violet" },
    ],
  },
  {
    id: "midnight-express",
    title: "The Midnight Express",
    subtitle: "Five to midnight at the little station",
    difficulty: "Midnight",
    timeLimit: 210,
    paint: paintTrain,
    accent: "#c8a8ff",
    differences: [
      { id: "clock", x: 300, y: 142, r: 34, label: "The station clock jumped five minutes" },
      { id: "signal", x: 470, y: 198, r: 30, label: "The signal turned green" },
      { id: "driver", x: 247, y: 312, r: 30, label: "The driver left the cab" },
      { id: "carriage-window", x: 468, y: 324, r: 32, label: "A carriage window went dark" },
      { id: "emblem", x: 140, y: 330, r: 30, label: "The boiler star turned teal" },
      { id: "stripe", x: 336, y: 370, r: 28, label: "The carriage stripe turned coral" },
      { id: "lamp", x: 560, y: 380, r: 30, label: "The platform lamp turned pink" },
      { id: "balloon", x: 379, y: 388, r: 30, label: "The child's balloon turned blue" },
      { id: "bench-cat", x: 212, y: 444, r: 30, label: "The station cat left the bench" },
      { id: "suitcase", x: 92, y: 464, r: 30, label: "The red suitcase turned green" },
    ],
  },
  {
    id: "winter-village",
    title: "The Winter Village Fair",
    subtitle: "One great tree, sixty sparkles",
    difficulty: "Blizzard",
    timeLimit: 195,
    paint: paintWinter,
    accent: "#a8d8ff",
    differences: [
      { id: "topper", x: 300, y: 96, r: 34, label: "The star became a crescent moon" },
      { id: "smoke", x: 86, y: 212, r: 30, label: "The cottage smoke vanished" },
      { id: "bauble", x: 262, y: 266, r: 30, label: "The great bauble turned gold" },
      { id: "cottage-window", x: 70, y: 342, r: 28, label: "A cottage window went dark" },
      { id: "wreath", x: 508, y: 378, r: 30, label: "The door wreath was taken down" },
      { id: "snowman-scarf", x: 492, y: 416, r: 30, label: "The snowman's scarf turned teal" },
      { id: "reindeer-bow", x: 449, y: 422, r: 28, label: "The reindeer's bow turned red" },
      { id: "skater-scarf", x: 128, y: 442, r: 30, label: "The skater's scarf turned teal" },
      { id: "gift", x: 362, y: 468, r: 30, label: "A present changed its wrapping" },
      { id: "sled", x: 58, y: 500, r: 32, label: "The sled turned blue" },
    ],
  },
  {
    id: "balloon-festival",
    title: "The Balloon Festival",
    subtitle: "Twelve balloons over the valley",
    difficulty: "Sky-high",
    timeLimit: 225,
    paint: paintBalloon,
    accent: "#ff9e7a",
    differences: [
      { id: "hero-stripe", x: 300, y: 148, r: 36, label: "The great balloon's stripe turned teal" },
      { id: "teal-balloon", x: 110, y: 122, r: 40, label: "The blue balloon turned violet" },
      { id: "violet-emblem", x: 478, y: 118, r: 36, label: "The moon emblem became a star" },
      { id: "coral-balloon", x: 180, y: 268, r: 36, label: "One balloon drifted away" },
      { id: "green-balloon", x: 440, y: 262, r: 36, label: "The green balloon turned pink" },
      { id: "basket-flag", x: 340, y: 286, r: 28, label: "The basket pennant turned pink" },
      { id: "tent", x: 88, y: 466, r: 32, label: "The tent stripes turned blue" },
      { id: "cottage-window", x: 504, y: 470, r: 28, label: "A cottage window went dark" },
      { id: "cat", x: 152, y: 482, r: 26, label: "The fairground cat wandered off" },
      { id: "bunting-flag", x: 300, y: 488, r: 28, label: "One bunting flag turned pink" },
    ],
  },
  {
    id: "desert-oasis",
    title: "The Desert Oasis",
    subtitle: "A caravan rests by still water",
    difficulty: "Mirage",
    timeLimit: 225,
    paint: paintDesert,
    accent: "#f2b25c",
    differences: [
      { id: "moon", x: 512, y: 76, r: 36, label: "The moon turned its horns" },
      { id: "shooting-star", x: 182, y: 100, r: 36, label: "The shooting star faded" },
      { id: "dates", x: 138, y: 288, r: 28, label: "The dates turned unripe green" },
      { id: "tent-flag", x: 176, y: 328, r: 26, label: "The tent pennant turned gold" },
      { id: "camel-blanket", x: 450, y: 328, r: 36, label: "The camel's blanket turned teal" },
      { id: "scarf", x: 222, y: 432, r: 28, label: "The traveller's scarf turned teal" },
      { id: "lantern", x: 384, y: 416, r: 30, label: "The camp lantern turned rose" },
      { id: "amphora", x: 66, y: 472, r: 30, label: "The amphora turned turquoise" },
      { id: "fennec", x: 548, y: 498, r: 34, label: "The fennec fox slipped away" },
      { id: "lily-flower", x: 330, y: 506, r: 28, label: "The pond flower turned white" },
    ],
  },
  {
    id: "jungle-temple",
    title: "The Jungle Temple",
    subtitle: "Stone steps, toucans and a waterfall",
    difficulty: "Overgrown",
    timeLimit: 210,
    paint: paintJungle,
    accent: "#5ee0a0",
    differences: [
      { id: "temple-gem", x: 300, y: 88, r: 32, label: "The temple gem turned ruby" },
      { id: "toucan-beak", x: 160, y: 168, r: 34, label: "The toucan's beak turned pink" },
      { id: "monkey", x: 452, y: 176, r: 40, label: "The monkey swung away" },
      { id: "fruit", x: 394, y: 224, r: 32, label: "The hanging fruit turned gold" },
      { id: "butterfly", x: 196, y: 262, r: 30, label: "The butterfly turned orange" },
      { id: "idol-eyes", x: 92, y: 354, r: 30, label: "The idol fell asleep" },
      { id: "rainbow", x: 420, y: 382, r: 40, label: "A rainbow rose in the mist" },
      { id: "doorway", x: 300, y: 422, r: 34, label: "The doorway glow turned teal" },
      { id: "frog", x: 150, y: 498, r: 30, label: "The frog hopped away" },
      { id: "great-flower", x: 516, y: 500, r: 36, label: "The great flower turned violet" },
    ],
  },
  {
    id: "venice-dusk",
    title: "Venice at Dusk",
    subtitle: "Gondolas, bridges and lamplight",
    difficulty: "Serenade",
    timeLimit: 225,
    paint: paintVenice,
    accent: "#ff8ab0",
    differences: [
      { id: "moon", x: 88, y: 76, r: 32, label: "The moon turned its horns" },
      { id: "window", x: 519, y: 210, r: 28, label: "A tall window went dark" },
      { id: "laundry-shirt", x: 300, y: 222, r: 28, label: "The white shirt turned rose" },
      { id: "geraniums", x: 553, y: 272, r: 28, label: "The geraniums turned violet" },
      { id: "bridge-lamp", x: 300, y: 282, r: 26, label: "The bridge lamp turned rose" },
      { id: "cafe-awning", x: 79, y: 344, r: 34, label: "The café awning turned teal" },
      { id: "bridge-cat", x: 392, y: 362, r: 28, label: "The bridge cat wandered off" },
      { id: "ribbon", x: 204, y: 394, r: 28, label: "The gondolier's ribbon turned teal" },
      { id: "gondola-lantern", x: 426, y: 444, r: 30, label: "The gondola lantern turned teal" },
      { id: "rowboat", x: 118, y: 484, r: 36, label: "The little rowboat turned red" },
    ],
  },
  {
    id: "little-bakery",
    title: "The Little Bakery",
    subtitle: "Warm bread and a sleeping cat",
    difficulty: "Cosy",
    timeLimit: 210,
    paint: paintBakery,
    accent: "#ffb98a",
    differences: [
      { id: "lamp-shade", x: 300, y: 72, r: 32, label: "The middle lamp turned rose" },
      { id: "window-moon", x: 86, y: 132, r: 34, label: "The moon became a star" },
      { id: "chalkboard", x: 462, y: 196, r: 30, label: "The chalk croissant became a cupcake" },
      { id: "bunting-flag", x: 300, y: 198, r: 26, label: "One bunting flag turned pink" },
      { id: "jam-jar", x: 496, y: 266, r: 25, label: "The strawberry jam turned green" },
      { id: "hat-ribbon", x: 150, y: 338, r: 22, label: "The baker's hat ribbon turned teal" },
      { id: "cupcake-cherry", x: 124, y: 380, r: 22, label: "A cupcake lost its cherry" },
      { id: "cake-icing", x: 318, y: 378, r: 36, label: "The cake icing turned teal" },
      { id: "cat-bow", x: 391, y: 402, r: 26, label: "The cat's bow turned pink" },
      { id: "oven-flames", x: 530, y: 470, r: 36, label: "The oven flames turned blue" },
    ],
  },
  {
    id: "autumn-camp",
    title: "The Autumn Camp",
    subtitle: "A campfire under falling leaves",
    difficulty: "Ember",
    timeLimit: 195,
    paint: paintAutumn,
    accent: "#f28c4e",
    differences: [
      { id: "moon", x: 96, y: 78, r: 30, label: "The moon turned its horns" },
      { id: "owl-eyes", x: 470, y: 171, r: 28, label: "The owl fell asleep" },
      { id: "canopy-blob", x: 30, y: 238, r: 36, label: "One bough turned to gold" },
      { id: "lantern", x: 300, y: 282, r: 34, label: "The paper lantern turned teal" },
      { id: "tent-flag", x: 209, y: 332, r: 28, label: "The tent flag turned gold" },
      { id: "fox-scarf", x: 510, y: 458, r: 30, label: "The fox's scarf turned rose" },
      { id: "guitar", x: 234, y: 468, r: 30, label: "The guitar turned teal" },
      { id: "kettle", x: 418, y: 478, r: 28, label: "The kettle turned blue" },
      { id: "mushroom", x: 556, y: 498, r: 30, label: "The toadstool turned violet" },
      { id: "pumpkin", x: 64, y: 502, r: 34, label: "The pumpkin's grin went dark" },
    ],
  },
];

export const TOTAL_DIFFERENCES = SCENES.reduce(
  (sum, scene) => sum + scene.differences.length, 0);

export function sceneById(id) {
  return SCENES.find((scene) => scene.id === id) || SCENES[0];
}

// Which unfound difference (if any) sits under a stage point?
export function differenceAt(scene, foundIds, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const diff of scene.differences) {
    if (foundIds.has(diff.id)) continue;
    const distance = Math.hypot(x - diff.x, y - diff.y);
    if (distance <= diff.r && distance < bestDistance) {
      best = diff;
      bestDistance = distance;
    }
  }
  return best;
}
