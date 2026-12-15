// paint-winter.js — Level 6: "The Winter Village Fair".
// Snowy cottages, a great decorated pine, a skater on the frozen
// pond, a snowman, a reindeer and presents piled in the drifts.
// Twin B changes ten details (the tree topper, the snowman's scarf,
// a cottage window, one big bauble, the skater's scarf, a present,
// the door wreath, the chimney smoke, the reindeer's bow and the
// sled).

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, starField, sparkle, fullMoon, festoonLights,
  windowPane, pineTree, finishPainting, personFigure, lampPost,
  starShape, giftBox, crescentMoon,
} from "./paint-kit.js";

export function paintWinter(ctx, variant) {
  const rand = seededRandom(2468012);
  const twin = variant === "B";

  paintWinterSky(ctx, rand);
  paintMountainsAndForest(ctx, rand);
  paintSnowGround(ctx, rand);
  paintCottage(ctx, { x: 36, w: 140, wall: "#8a4a52", roof: "#5e3a5e", name: "left" }, twin);
  paintCottage(ctx, { x: 440, w: 136, wall: "#3d6e7d", roof: "#4a3a6e", name: "right" }, twin);
  paintGreatTree(ctx, twin, rand);
  paintStringLights(ctx, rand);
  paintFrozenPond(ctx, twin);
  paintSnowman(ctx, twin);
  paintReindeer(ctx, twin);
  paintSledAndChildren(ctx, twin);
  paintFallingSnow(ctx, rand);
  finishPainting(ctx, rand, "rgba(10,16,52,0.30)");
}

function paintWinterSky(ctx, rand) {
  verticalSky(ctx, [
    [0, "#101a4a"], [0.42, "#1d2c66"], [0.78, "#33507e"], [1, "#4a6e96"],
  ], 600, 360);
  starField(ctx, rand, 170, 240, "#ffffff", 1.7);
  fullMoon(ctx, 522, 74, 27);
  sparkle(ctx, 120, 60, 7, "#ffe9c9");
  sparkle(ctx, 330, 44, 5.4, "#d8e8ff");
  sparkle(ctx, 446, 130, 5, "#ffe9c9");
  // A whisper of aurora over the rooftops.
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const [y, colour, alpha] of [[96, "#3fe0b0", 0.13], [122, "#57c8ff", 0.10]]) {
    ctx.strokeStyle = colour;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 17;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(20, y + 26);
    ctx.bezierCurveTo(180, y - 30, 380, y + 40, 580, y - 14);
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function paintMountainsAndForest(ctx, rand) {
  // Snow-capped peaks.
  const peaks = [[-20, 300, 130, 168], [110, 300, 250, 140], [300, 300, 420, 158], [470, 300, 620, 176]];
  for (const [x1, y, x2, peakY] of peaks) {
    const midX = (x1 + x2) / 2;
    polygon(ctx, [[x1, y], [midX, peakY], [x2, y]], "#2c3c6e");
    polygon(ctx, [[midX - 26, peakY + 34], [midX, peakY], [midX + 26, peakY + 34],
      [midX + 10, peakY + 26], [midX, peakY + 38], [midX - 12, peakY + 27]], "#e8f2fc");
  }
  // Pine forest silhouette band.
  for (let i = 0; i < 26; i++) {
    const x = i * 24 + (rand() - 0.5) * 10;
    const h = 52 + rand() * 44;
    pineTree(ctx, x, 338, h, i % 2 ? "#16264e" : "#1a2c58", true);
  }
}

function paintSnowGround(ctx, rand) {
  const grad = ctx.createLinearGradient(0, 330, 0, 540);
  grad.addColorStop(0, "#dfeaf8");
  grad.addColorStop(0.5, "#c4d8f0");
  grad.addColorStop(1, "#9cb8dc");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 344);
  ctx.quadraticCurveTo(160, 326, 320, 340);
  ctx.quadraticCurveTo(470, 352, 600, 336);
  ctx.lineTo(600, 540);
  ctx.lineTo(0, 540);
  ctx.closePath();
  ctx.fill();
  // Drifts with blue shadow sides.
  for (const [x, y, rx] of [[90, 448, 110], [300, 478, 150], [510, 452, 105], [180, 524, 130], [440, 528, 140]]) {
    ellipse(ctx, x, y, rx, 17, "rgba(255,255,255,0.75)");
    ellipse(ctx, x + rx * 0.3, y + 7, rx * 0.7, 11, "rgba(140,175,220,0.4)");
  }
  // Sparkle in the snow.
  for (let i = 0; i < 70; i++) {
    ctx.globalAlpha = 0.25 + rand() * 0.6;
    disc(ctx, rand() * 600, 350 + rand() * 184, 1.5, "#ffffff");
  }
  ctx.globalAlpha = 1;
  // Footprints wandering toward the tree.
  ctx.fillStyle = "rgba(120,155,205,0.55)";
  for (let i = 0; i < 9; i++) {
    const x = 196 + i * 13, y = 528 - i * 8;
    ellipse(ctx, x, y, 4.6, 2.6, "rgba(120,155,205,0.55)", 0.5);
    ellipse(ctx, x + 7, y - 4, 4.6, 2.6, "rgba(120,155,205,0.55)", 0.5);
  }
  // Picket fence half-buried in snow, both sides.
  for (const startX of [8, 492]) {
    for (let i = 0; i < 5; i++) {
      const x = startX + i * 22, y = 442 - (startX === 8 ? i * 2 : -i * 2);
      polygon(ctx, [[x, y], [x + 8, y], [x + 8, y - 30], [x + 4, y - 37], [x, y - 30]], "#7d8fb0");
      ellipse(ctx, x + 4, y - 34, 6.4, 3.4, "#ffffff");
    }
    strokeLine(ctx, startX - 2, 424, startX + 96, startX === 8 ? 416 : 432, "#6e82a4", 4);
  }
}

function paintCottage(ctx, cottage, twin) {
  const { x, w, wall, roof, name } = cottage;
  const wallTop = 308, wallBottom = 424;
  ellipse(ctx, x + w / 2, wallBottom + 8, w / 2 + 14, 11, "rgba(110,145,200,0.45)");
  // Timber walls with corner posts.
  ctx.fillStyle = wall;
  ctx.fillRect(x, wallTop, w, wallBottom - wallTop);
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.fillRect(x, wallTop, w * 0.34, wallBottom - wallTop);
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(x, wallTop, 7, wallBottom - wallTop);
  ctx.fillRect(x + w - 7, wallTop, 7, wallBottom - wallTop);
  ctx.fillRect(x, wallTop, w, 7);
  // Steep roof under a thick cap of snow.
  polygon(ctx, [[x - 14, wallTop + 6], [x + w + 14, wallTop + 6], [x + w / 2, wallTop - 62]], roof);
  polygon(ctx, [[x - 14, wallTop + 6], [x + w + 14, wallTop + 6], [x + w / 2, wallTop - 62],
    [x + w / 2 - 16, wallTop - 40], [x + 22, wallTop - 2]], "rgba(255,255,255,0.92)");
  ellipse(ctx, x + w / 2, wallTop - 60, 17, 7, "#ffffff");
  // Icicles along the eaves.
  ctx.fillStyle = "rgba(210,238,255,0.9)";
  for (let i = 0; i < 7; i++) {
    const ix = x + 8 + i * ((w - 16) / 6);
    polygon(ctx, [[ix - 3, wallTop + 6], [ix + 3, wallTop + 6], [ix, wallTop + 20 + (i % 3) * 6]],
      "rgba(210,238,255,0.9)");
  }
  // Chimney. The left cottage's smoke curl is a difference.
  const chimneyX = name === "left" ? x + 34 : x + w - 44;
  ctx.fillStyle = "#6e4a52";
  ctx.fillRect(chimneyX, wallTop - 66, 17, 34);
  ellipse(ctx, chimneyX + 8.5, wallTop - 66, 12, 4.6, "#ffffff");
  if (!(name === "left" && twin)) {
    ctx.strokeStyle = "rgba(240,246,255,0.85)";
    ctx.lineWidth = 4.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(chimneyX + 9, wallTop - 72);
    ctx.bezierCurveTo(chimneyX - 2, wallTop - 88, chimneyX + 22, wallTop - 96, chimneyX + 14, wallTop - 114);
    ctx.stroke();
    disc(ctx, chimneyX + 15, wallTop - 118, 6.4, "rgba(240,246,255,0.6)");
    disc(ctx, chimneyX + 22, wallTop - 128, 4.6, "rgba(240,246,255,0.45)");
  }
  // Windows. One left-cottage window is a difference: lit in A, dark in B.
  if (name === "left") {
    windowPane(ctx, x + 24, 330, 19, 24, !twin);
    windowPane(ctx, x + 96, 330, 19, 24, true);
    windowPane(ctx, x + 24, 378, 19, 24, true);
  } else {
    windowPane(ctx, x + 20, 330, 19, 24, true);
    windowPane(ctx, x + w - 39, 330, 19, 24, false);
    windowPane(ctx, x + w - 39, 378, 19, 24, true);
  }
  // Door with a step of packed snow. The right cottage's wreath is
  // a difference: hung in A, taken down in B.
  const doorX = x + w / 2 - 16;
  fillRoundRect(ctx, doorX, 356, 32, 68, 13, "#4a3220");
  fillRoundRect(ctx, doorX + 4, 360, 24, 64, 10, "#5e4030");
  disc(ctx, doorX + 24, 392, 3, "#c8a03c");
  ellipse(ctx, doorX + 16, 426, 26, 6, "#ffffff");
  if (name === "right" && !twin) {
    const wx = doorX + 16, wy = 378;
    ctx.strokeStyle = "#1f7d52";
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(wx, wy, 13, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      disc(ctx, wx + Math.cos(a) * 13, wy + Math.sin(a) * 13, 2.8, i % 2 ? "#e8544e" : "#ffc95e");
    }
    polygon(ctx, [[wx - 8, wy + 12], [wx, wy + 16], [wx - 6, wy + 22]], "#e8544e");
    polygon(ctx, [[wx + 8, wy + 12], [wx, wy + 16], [wx + 6, wy + 22]], "#e8544e");
  }
  // Firewood stack and a lantern by the door.
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 3 - (row === 2 ? 1 : 0); i++) {
      const lx = x + 12 + i * 15 + row * 6, ly = 416 - row * 11;
      disc(ctx, lx, ly, 7, "#8a5a34");
      disc(ctx, lx, ly, 4.4, "#c8a06e");
    }
  }
  glow(ctx, doorX - 14, 366, 22, "#ffc95e", 0.6);
  fillRoundRect(ctx, doorX - 19, 358, 10, 14, 3, "#ffc95e");
}

function paintGreatTree(ctx, twin, rand) {
  const cx = 300, baseY = 458;
  ellipse(ctx, cx, baseY + 10, 118, 15, "rgba(110,145,200,0.5)");
  // Trunk and tiered branches, snow dusted.
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(cx - 11, baseY - 34, 22, 38);
  const tiers = [
    { y: baseY, w: 228, h: 128 },
    { y: baseY - 78, w: 188, h: 118 },
    { y: baseY - 152, w: 146, h: 108 },
    { y: baseY - 220, w: 104, h: 98 },
    { y: baseY - 282, w: 62, h: 84 },
  ];
  tiers.forEach((tier, i) => {
    const colour = ["#14503c", "#175c44", "#1a684c", "#1f7454", "#237f5c"][i];
    polygon(ctx, [
      [cx - tier.w / 2, tier.y], [cx + tier.w / 2, tier.y], [cx, tier.y - tier.h],
    ], colour);
    // Snow resting on the tier's shoulders.
    polygon(ctx, [
      [cx - tier.w * 0.3, tier.y - tier.h * 0.42],
      [cx + tier.w * 0.3, tier.y - tier.h * 0.42],
      [cx, tier.y - tier.h],
    ], "rgba(240,248,255,0.85)");
    ctx.strokeStyle = "rgba(8,44,32,0.5)";
    ctx.lineWidth = 2.4;
    for (let b = 0; b < 5; b++) {
      const bx = cx - tier.w / 2 + (b + 0.5) * (tier.w / 5);
      ctx.beginPath();
      ctx.moveTo(bx, tier.y - 4);
      ctx.quadraticCurveTo(bx + 6, tier.y - tier.h * 0.3, cx + (bx - cx) * 0.55, tier.y - tier.h * 0.52);
      ctx.stroke();
    }
  });
  // Spiral garland of warm lights.
  const bulbColours = ["#ffc95e", "#ff8a7a", "#7ae0c8", "#ffd98a", "#c8a8ff"];
  for (let i = 0; i < 46; i++) {
    const t = i / 45;
    const y = baseY - 26 - t * 300;
    const halfW = 104 - t * 76;
    const x = cx + Math.sin(t * Math.PI * 5.2) * halfW;
    const colour = bulbColours[i % bulbColours.length];
    glow(ctx, x, y, 13, colour, 0.55);
    disc(ctx, x, y, 4.2, colour);
    disc(ctx, x - 1.3, y - 1.4, 1.4, "#ffffff");
  }
  // Baubles scattered through the branches (seeded, same in both).
  const baubles = ["#e8544e", "#ffc95e", "#63b8e0", "#ff8ab0", "#c8a8ff", "#7ae0a0"];
  for (let i = 0; i < 30; i++) {
    const t = rand();
    const y = baseY - 30 - t * 292;
    const halfW = (104 - t * 76) * (0.35 + rand() * 0.6);
    const x = cx + (rand() > 0.5 ? halfW : -halfW);
    const colour = baubles[i % baubles.length];
    strokeLine(ctx, x, y - 9, x, y - 4, "rgba(240,246,255,0.7)", 1.4);
    disc(ctx, x, y + 3, 6.4, colour);
    disc(ctx, x - 2, y + 0.6, 2, "rgba(255,255,255,0.75)");
  }
  // One great bauble (a difference: red in A, gold in B).
  const bigBauble = twin ? "#ffc95e" : "#e83a4e";
  strokeLine(ctx, 262, 238, 262, 252, "rgba(240,246,255,0.8)", 2);
  glow(ctx, 262, 266, 26, bigBauble, 0.55);
  disc(ctx, 262, 266, 14, bigBauble);
  disc(ctx, 257, 260, 4.4, "rgba(255,255,255,0.85)");
  fillRoundRect(ctx, 256, 248, 12, 7, 2.4, "#c8a03c");
  // Candy canes tucked in the branches.
  for (const [x, y] of [[348, 330], [238, 384], [330, 210]]) {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y + 20);
    ctx.lineTo(x, y - 8);
    ctx.arc(x + 7, y - 8, 7, Math.PI, 0);
    ctx.stroke();
    ctx.strokeStyle = "#e8544e";
    ctx.lineWidth = 6;
    for (const off of [14, 4, -6]) {
      ctx.beginPath();
      ctx.moveTo(x - 3, y + off);
      ctx.lineTo(x + 3, y + off - 4);
      ctx.stroke();
    }
  }
  // The topper (a difference: a gold star in A, a crescent in B).
  if (twin) {
    glow(ctx, cx, 96, 34, "#ffe9a3", 0.55);
    crescentMoon(ctx, cx, 96, 19, "#ffe9a3", false);
  } else {
    glow(ctx, cx, 96, 40, "#ffc95e", 0.7);
    starShape(ctx, cx, 96, 21, "#ffc95e");
    starShape(ctx, cx, 96, 13, "#ffe9a3");
  }
  // Presents piled in the drifts. One (a difference) is violet in A
  // and green in B.
  giftBox(ctx, 228, 478, 40, 32, "#e8544e", "#ffd98a");
  giftBox(ctx, 272, 486, 34, 26, "#63b8e0", "#ffffff");
  giftBox(ctx, 316, 480, 44, 36, "#f2a541", "#e8544e");
  giftBox(ctx, 362, 484, 38, 30, twin ? "#2a9d63" : "#9a5fd0", "#ffe9a3");
  giftBox(ctx, 252, 500, 30, 22, "#ff8ab0", "#ffffff");
  giftBox(ctx, 338, 502, 32, 24, "#2a9d8f", "#ffd98a");
}

function paintStringLights(ctx, rand) {
  const palette = ["#ffc95e", "#ff8a7a", "#7ae0c8", "#ffd98a", "#c8a8ff"];
  festoonLights(ctx, 168, 300, 252, 252, 30, 8, palette, rand);
  festoonLights(ctx, 348, 252, 444, 298, 30, 8, palette, rand);
  lampPost(ctx, 196, 486, 112, "#ffe9a3");
}

function paintFrozenPond(ctx, twin) {
  // Ice rink in the left foreground.
  ellipse(ctx, 146, 500, 138, 36, "#a8d4f0");
  ellipse(ctx, 146, 496, 130, 32, "#c4e6f8");
  ellipse(ctx, 104, 488, 62, 15, "rgba(255,255,255,0.55)");
  ctx.strokeStyle = "rgba(110,165,215,0.7)";
  ctx.lineWidth = 1.8;
  for (const [x1, y1, x2, y2] of [[60, 502, 128, 492], [128, 492, 196, 504], [96, 516, 170, 508], [196, 504, 232, 494]]) {
    strokeLine(ctx, x1, y1, x2, y2, "rgba(110,165,215,0.7)", 1.8);
  }
  // Skate trails curving over the ice.
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(146, 500, 96, 22, 0, Math.PI * 0.15, Math.PI * 1.35);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(146, 500, 64, 14, 0, Math.PI * 1.1, Math.PI * 2.2);
  ctx.stroke();

  // The skater, mid-glide. Her scarf is a difference: coral in A,
  // teal in B.
  const x = 152, y = 492;
  ellipse(ctx, x, y + 4, 30, 5, "rgba(90,140,200,0.5)");
  ctx.lineCap = "round";
  ctx.strokeStyle = "#3d3268";                        // legs
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(x, y - 26); ctx.lineTo(x - 4, y - 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 26); ctx.quadraticCurveTo(x + 22, y - 20, x + 34, y - 32); ctx.stroke();
  strokeLine(ctx, x - 12, y, x + 6, y, "#8aa8c8", 2.6);   // skate blades
  strokeLine(ctx, x + 28, y - 28, x + 44, y - 36, "#8aa8c8", 2.6);
  polygon(ctx, [[x - 13, y - 24], [x + 13, y - 24], [x + 8, y - 52], [x - 8, y - 52]], "#c8405e"); // dress
  polygon(ctx, [[x - 13, y - 24], [x + 13, y - 24], [x + 15, y - 16], [x - 15, y - 16]], "#e86a8a");
  ctx.strokeStyle = "#c8405e";                        // arms out for balance
  ctx.lineWidth = 6.4;
  ctx.beginPath(); ctx.moveTo(x - 7, y - 48); ctx.quadraticCurveTo(x - 26, y - 44, x - 34, y - 56); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 7, y - 48); ctx.quadraticCurveTo(x + 24, y - 52, x + 32, y - 44); ctx.stroke();
  disc(ctx, x - 35, y - 57, 3.6, "#f2c49b");
  disc(ctx, x + 33, y - 43, 3.6, "#f2c49b");
  disc(ctx, x, y - 62, 9, "#f2c49b");                 // head + bobble hat
  ctx.fillStyle = "#f2d24e";
  ctx.beginPath(); ctx.arc(x, y - 66, 9.6, Math.PI, 0); ctx.closePath(); ctx.fill();
  fillRoundRect(ctx, x - 10, y - 69, 20, 5.4, 2.6, "#f2a541");
  disc(ctx, x, y - 78, 4.4, "#ffffff");
  disc(ctx, x + 3.6, y - 61, 1.4, "#2b2140");
  disc(ctx, x + 6.6, y - 58, 2.4, "rgba(255,140,140,0.6)");
  // The flowing scarf.
  const scarf = twin ? "#2a9d8f" : "#ff8a5e";
  fillRoundRect(ctx, x - 8, y - 56, 16, 6.4, 3, scarf);
  ctx.strokeStyle = scarf;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 52);
  ctx.quadraticCurveTo(x - 28, y - 58, x - 42, y - 48);
  ctx.stroke();
  ctx.lineWidth = 5.4;
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 49);
  ctx.quadraticCurveTo(x - 24, y - 48, x - 36, y - 40);
  ctx.stroke();
}

function paintSnowman(ctx, twin) {
  const x = 492, baseY = 512;
  ellipse(ctx, x, baseY + 4, 44, 8, "rgba(110,145,200,0.5)");
  disc(ctx, x, baseY - 30, 31, "#ffffff");
  disc(ctx, x, baseY - 76, 23, "#ffffff");
  disc(ctx, x, baseY - 110, 16.4, "#ffffff");
  ellipse(ctx, x - 10, baseY - 40, 16, 20, "rgba(180,210,245,0.5)");
  // Twig arms, one waving.
  ctx.strokeStyle = "#5e4030";
  ctx.lineWidth = 4.4;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 20, baseY - 82); ctx.quadraticCurveTo(x - 44, baseY - 96, x - 52, baseY - 116); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 52, baseY - 116); ctx.lineTo(x - 62, baseY - 124); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 52, baseY - 116); ctx.lineTo(x - 50, baseY - 130); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 20, baseY - 82); ctx.quadraticCurveTo(x + 42, baseY - 74, x + 50, baseY - 58); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 50, baseY - 58); ctx.lineTo(x + 60, baseY - 64); ctx.stroke();
  // Face: coal eyes, carrot nose, pebble smile.
  disc(ctx, x - 5.6, baseY - 114, 2.4, "#241a42");
  disc(ctx, x + 5.6, baseY - 114, 2.4, "#241a42");
  polygon(ctx, [[x, baseY - 110], [x + 24, baseY - 106], [x, baseY - 103]], "#f28c3c");
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (0.18 + i * 0.16);
    disc(ctx, x + Math.cos(a) * 8.4, baseY - 108 + Math.sin(a) * 7, 1.5, "#241a42");
  }
  disc(ctx, x - 10, baseY - 106, 3.4, "rgba(255,150,150,0.55)");
  // Top hat with a holly sprig.
  ctx.fillStyle = "#241a42";
  ctx.fillRect(x - 11, baseY - 146, 22, 22);
  ellipse(ctx, x, baseY - 124, 17, 4, "#241a42");
  ctx.fillStyle = "#c8403c";
  ctx.fillRect(x - 11, baseY - 132, 22, 6);
  disc(ctx, x + 13, baseY - 134, 3.2, "#e8544e");
  ellipse(ctx, x + 17, baseY - 138, 5.4, 2.8, "#2a9d63", -0.6);
  // The scarf (a difference: red in A, teal in B).
  const scarf = twin ? "#2a9d8f" : "#e8544e";
  fillRoundRect(ctx, x - 15, baseY - 98, 30, 9, 4.4, scarf);
  polygon(ctx, [[x + 6, baseY - 90], [x + 17, baseY - 90], [x + 15, baseY - 62], [x + 5, baseY - 66]], scarf);
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.fillRect(x + 6, baseY - 70, 10, 3.4);
  // Coal buttons.
  disc(ctx, x, baseY - 80, 3, "#241a42");
  disc(ctx, x, baseY - 66, 3, "#241a42");
  disc(ctx, x, baseY - 40, 3.4, "#241a42");
  disc(ctx, x, baseY - 24, 3.4, "#241a42");
}

function paintReindeer(ctx, twin) {
  // A small reindeer by the tree, wearing a bow (a difference: gold
  // in A, red in B).
  const x = 414, baseY = 494;
  ellipse(ctx, x, baseY + 4, 42, 7, "rgba(110,145,200,0.5)");
  ctx.strokeStyle = "#8a5a3c";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  for (const [lx, bend] of [[-24, -4], [-12, 3], [16, -3], [27, 4]]) {
    ctx.beginPath();
    ctx.moveTo(x + lx, baseY - 34);
    ctx.quadraticCurveTo(x + lx + bend, baseY - 18, x + lx + bend, baseY);
    ctx.stroke();
    disc(ctx, x + lx + bend, baseY, 4, "#5e4030");
  }
  ellipse(ctx, x, baseY - 44, 38, 24, "#a87448");
  ellipse(ctx, x - 4, baseY - 36, 28, 15, "#c89868");
  disc(ctx, x - 34, baseY - 52, 9, "#f2e3c8");        // tail
  // Neck and head, turned toward the tree.
  ctx.strokeStyle = "#a87448";
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(x + 28, baseY - 54);
  ctx.quadraticCurveTo(x + 42, baseY - 76, x + 40, baseY - 92);
  ctx.stroke();
  ellipse(ctx, x + 44, baseY - 96, 15, 11, "#b88454", 0.35);
  ellipse(ctx, x + 56, baseY - 90, 8.6, 6.4, "#c89868", 0.35);
  disc(ctx, x + 63, baseY - 92, 4.6, "#e83a4e");      // red nose
  disc(ctx, x + 61.4, baseY - 93.6, 1.6, "#ffffff");
  disc(ctx, x + 44, baseY - 100, 3, "#2b1c14");
  disc(ctx, x + 45, baseY - 101, 1.2, "#ffffff");
  ellipse(ctx, x + 32, baseY - 104, 8, 4.4, "#96683e", -0.7);  // ear
  // Antlers.
  ctx.strokeStyle = "#7a5a3c";
  ctx.lineWidth = 3.6;
  for (const s of [-1, 1]) {
    const ax = x + 38 + s * 7;
    ctx.beginPath();
    ctx.moveTo(ax, baseY - 106);
    ctx.quadraticCurveTo(ax + s * 8, baseY - 128, ax + s * 16, baseY - 140);
    ctx.stroke();
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(ax + s * 6, baseY - 122);
    ctx.lineTo(ax + s * 2, baseY - 136);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ax + s * 11, baseY - 132);
    ctx.lineTo(ax + s * 18, baseY - 140);
    ctx.stroke();
    ctx.lineWidth = 3.6;
  }
  // The bow at its throat.
  const bow = twin ? "#e8544e" : "#ffc95e";
  polygon(ctx, [[x + 34, baseY - 72], [x + 18, baseY - 80], [x + 20, baseY - 62]], bow);
  polygon(ctx, [[x + 36, baseY - 72], [x + 50, baseY - 82], [x + 52, baseY - 63]], bow);
  disc(ctx, x + 35, baseY - 72, 4.6, bow);
  glow(ctx, x + 35, baseY - 72, 14, bow, 0.4);
}

function paintSledAndChildren(ctx, twin) {
  // Wooden sled in the left drifts (a difference: red in A, blue in B).
  const x = 58, y = 514;
  const sled = twin ? "#3d7dc8" : "#c8403c";
  ellipse(ctx, x + 14, y + 12, 52, 7, "rgba(110,145,200,0.5)");
  ctx.strokeStyle = "#8a5a34";
  ctx.lineWidth = 4.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 34, y + 8);
  ctx.lineTo(x + 44, y + 8);
  ctx.quadraticCurveTo(x + 62, y + 6, x + 60, y - 8);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 30, y + 2);
  ctx.lineTo(x + 40, y + 2);
  ctx.stroke();
  for (const sx of [-24, 4, 32]) {
    strokeLine(ctx, x + sx, y + 6, x + sx, y - 10, "#8a5a34", 4.4);
  }
  for (let i = 0; i < 4; i++) {
    fillRoundRect(ctx, x - 36, y - 20 + i * 6, 84, 4.6, 2.2, i % 2 ? sled : "#a8743c");
  }
  ctx.strokeStyle = "#e8dcc4";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x + 58, y - 10);
  ctx.quadraticCurveTo(x + 78, y - 2, x + 88, y - 14);
  ctx.stroke();
  giftBox(ctx, x + 2, y - 20, 30, 24, "#2a9d8f", "#ffd98a");
  // Two children watching the skater, mugs of cocoa in hand.
  personFigure(ctx, 252, 522, 0.72, "#2a6e9e", { hat: "bobble", hatColour: "#e8544e", scarf: "#ffd98a" });
  personFigure(ctx, 284, 524, 0.64, "#7a3b8c", { hat: "bobble", hatColour: "#7ae0c8", scarf: "#ff8ab0", flip: true });
  // A small dog sitting in the snow by the snowman.
  const dx = 448, dy = 520;
  ellipse(ctx, dx, dy, 15, 10, "#e8dcc4");
  disc(ctx, dx + 13, dy - 12, 8.4, "#e8dcc4");
  ellipse(ctx, dx + 8, dy - 17, 4.4, 7, "#b8946e", 0.4);
  disc(ctx, dx + 16, dy - 13, 1.7, "#2b2140");
  disc(ctx, dx + 21, dy - 10, 2.2, "#2b2140");
  ctx.strokeStyle = "#e8dcc4";
  ctx.lineWidth = 4.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(dx - 14, dy - 4);
  ctx.quadraticCurveTo(dx - 24, dy - 12, dx - 22, dy - 20);
  ctx.stroke();
  fillRoundRect(ctx, dx + 4, dy - 8, 13, 5, 2.4, "#e8544e");
}

function paintFallingSnow(ctx, rand) {
  for (let i = 0; i < 150; i++) {
    ctx.globalAlpha = 0.3 + rand() * 0.65;
    disc(ctx, rand() * 600, rand() * 530, 1 + rand() * 2.2, "#ffffff");
  }
  ctx.globalAlpha = 1;
  sparkle(ctx, 210, 150, 5, "#ffffff");
  sparkle(ctx, 420, 200, 4.6, "#e8f2fc");
}
