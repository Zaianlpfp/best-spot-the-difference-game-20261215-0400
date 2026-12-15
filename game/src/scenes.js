// scenes.js — the three Tiny Weather scenes and their seven hidden
// differences each. Coordinates live on the 600x540 painting stage;
// `r` is the forgiving click radius around the changed detail, and
// `label` is what the game whispers when you find it.

import { paintHarbour } from "./paint-harbour.js";
import { paintMarket } from "./paint-market.js";
import { paintObservatory } from "./paint-observatory.js";

export const SCENES = [
  {
    id: "gullhaven",
    title: "Dawn at Gullhaven",
    subtitle: "A harbour waking up",
    difficulty: "Gentle",
    timeLimit: 210,
    paint: paintHarbour,
    accent: "#ffb36b",
    differences: [
      { id: "lamp", x: 78, y: 116, r: 34, label: "The lighthouse lamp changed colour" },
      { id: "gull", x: 362, y: 104, r: 30, label: "One gull flew away" },
      { id: "pennant", x: 246, y: 190, r: 30, label: "The mast pennant changed colour" },
      { id: "sail-sun", x: 262, y: 300, r: 34, label: "The sun emblem left the sail" },
      { id: "window", x: 512, y: 296, r: 28, label: "A house window went dark" },
      { id: "buoy", x: 390, y: 442, r: 32, label: "The buoy slipped its mooring" },
      { id: "cat", x: 140, y: 488, r: 34, label: "The harbour cat wandered off" },
    ],
  },
  {
    id: "lantern-market",
    title: "The Lantern Market",
    subtitle: "Three stalls, a hundred lights",
    difficulty: "Tricky",
    timeLimit: 195,
    paint: paintMarket,
    accent: "#ff8a7a",
    differences: [
      { id: "moon", x: 520, y: 70, r: 36, label: "The moon changed its phase" },
      { id: "balloon", x: 88, y: 246, r: 32, label: "A balloon escaped the bunch" },
      { id: "sign", x: 312, y: 218, r: 34, label: "The stall sign swapped moon for star" },
      { id: "cat-tail", x: 530, y: 242, r: 34, label: "The market cat lifted its tail" },
      { id: "awning", x: 346, y: 284, r: 32, label: "One awning stripe changed colour" },
      { id: "lantern", x: 118, y: 340, r: 32, label: "A paper lantern changed colour" },
      { id: "jar", x: 84, y: 404, r: 34, label: "Oranges became plums" },
    ],
  },
  {
    id: "tiny-weather",
    title: "The Observatory of Tiny Weather",
    subtitle: "Pet clouds and a firefly jar",
    difficulty: "Keen-eyed",
    timeLimit: 180,
    paint: paintObservatory,
    accent: "#7ae0c8",
    differences: [
      { id: "aurora", x: 320, y: 52, r: 38, label: "A violet aurora ribbon faded" },
      { id: "star", x: 508, y: 98, r: 32, label: "A constellation star went out" },
      { id: "telescope", x: 338, y: 252, r: 38, label: "The telescope lowered its aim" },
      { id: "owl", x: 128, y: 292, r: 34, label: "The owl fell asleep" },
      { id: "rain-snow", x: 96, y: 426, r: 36, label: "The pet cloud turned rain to snow" },
      { id: "bloom", x: 540, y: 356, r: 34, label: "The sunflower became a moonflower" },
      { id: "fireflies", x: 352, y: 486, r: 34, label: "The fireflies left their jar" },
    ],
  },
];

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
