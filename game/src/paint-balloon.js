// paint-balloon.js — Level 7: "The Balloon Festival".
// A sunrise valley full of striped hot-air balloons over a fairground
// meadow. Twin B changes ten details (the hero balloon's centre
// stripe, its basket flag, two balloons' colours and emblem, one
// balloon gone entirely, a tent, a cottage window, one bunting flag
// and the fairground cat).

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, sparkle, cloud, gull, bunting, windowPane, pineTree,
  finishPainting, sittingCat, personFigure, starShape, crescentMoon,
  hexWithAlpha,
} from "./paint-kit.js";

export function paintBalloon(ctx, variant) {
  const rand = seededRandom(1122334);
  const twin = variant === "B";

  paintDawnSky(ctx, rand);
  paintDistantBalloons(ctx, twin);
  paintHills(ctx, rand);
  paintMeadow(ctx, rand, twin);
  // Mid-ground balloons (one of them is a difference: gone in B).
  if (!twin) balloon(ctx, 180, 268, 34, ["#ff8a5e", "#fff3e0", "#e8544e", "#fff3e0"], null);
  balloon(ctx, 440, 262, 36,
    twin ? ["#ff8ab0", "#fff3e0", "#e86a9e", "#fff3e0"]
         : ["#2a9d8f", "#fff3e0", "#57c8a8", "#fff3e0"], null);
  balloon(ctx, 110, 122, 44,
    twin ? ["#9a5fd0", "#f2e3ff", "#7a3b8c", "#f2e3ff"]
         : ["#2a8fb0", "#e8f6ff", "#63b8e0", "#e8f6ff"], "dots");
  balloon(ctx, 478, 112, 50, ["#7a3b8c", "#ffe9a3", "#9a5fd0", "#ffe9a3"],
    twin ? "star" : "moon");
  paintHeroBalloon(ctx, twin);
  paintFallingPetals(ctx, rand);
  finishPainting(ctx, rand, "rgba(40,14,52,0.26)");
}

function paintDawnSky(ctx, rand) {
  verticalSky(ctx, [
    [0, "#2c3a7d"], [0.34, "#6e5aa8"], [0.62, "#e87a8a"],
    [0.82, "#ffb36b"], [1, "#ffd98a"],
  ], 600, 430);
  // Fading stars up top.
  for (let i = 0; i < 60; i++) {
    ctx.globalAlpha = (0.25 + rand() * 0.6) * (1 - rand() * 0.4);
    disc(ctx, rand() * 600, rand() * 130, 0.6 + rand() * 1.4, "#ffffff");
  }
  ctx.globalAlpha = 1;
  // The sun, just clearing the hills.
  glow(ctx, 150, 398, 150, "#ffb340", 0.65);
  disc(ctx, 150, 398, 40, "#ffe9a3");
  disc(ctx, 150, 398, 32, "#fff3cf");
  cloud(ctx, 84, 210, 0.8, "#ffd9c9", 0.75);
  cloud(ctx, 528, 196, 0.7, "#ffc9d9", 0.7);
  cloud(ctx, 330, 56, 0.62, "#c9b8ec", 0.55);
  cloud(ctx, 70, 320, 0.55, "#ffe3c9", 0.6);
  // A skein of dawn birds.
  for (const [x, y, s] of [[392, 168, 11], [424, 152, 9], [360, 150, 8], [452, 176, 8]]) {
    gull(ctx, x, y, s, "#3d2c5e", 0.5);
  }
  sparkle(ctx, 250, 110, 6, "#ffe9c9");
  sparkle(ctx, 556, 66, 5, "#ffffff");
}

function paintDistantBalloons(ctx, twin) {
  // Tiny far-off balloons for depth (same in both twins).
  balloon(ctx, 66, 226, 19, ["#e8544e", "#fff3e0", "#ffb36b", "#fff3e0"], null, true);
  balloon(ctx, 536, 224, 21, ["#2a9d8f", "#fff3e0", "#7ae0c8", "#fff3e0"], null, true);
  balloon(ctx, 382, 76, 23, ["#e86a9e", "#fff3e0", "#ff8ab0", "#fff3e0"], null, true);
  balloon(ctx, 238, 66, 17, ["#63b8e0", "#ffffff", "#2a8fb0", "#ffffff"], null, true);
  balloon(ctx, 560, 330, 25, ["#f2a541", "#fff3e0", "#e8544e", "#fff3e0"], null, true);
  balloon(ctx, 40, 356, 22, ["#9a5fd0", "#f2e3ff", "#c8a8ff", "#f2e3ff"], null, true);
}

function paintHills(ctx, rand) {
  // Layered valley hills in dawn violet and green.
  ctx.fillStyle = "#5e4a8c";
  ctx.beginPath();
  ctx.moveTo(0, 404);
  ctx.quadraticCurveTo(140, 362, 300, 396);
  ctx.quadraticCurveTo(460, 428, 600, 388);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#3d6e6e";
  ctx.beginPath();
  ctx.moveTo(0, 440);
  ctx.quadraticCurveTo(180, 404, 360, 434);
  ctx.quadraticCurveTo(500, 456, 600, 432);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  // Pine silhouettes on the far ridge.
  for (let i = 0; i < 16; i++) {
    const x = 14 + i * 38 + (rand() - 0.5) * 14;
    pineTree(ctx, x, 442 - Math.abs(i - 8) * 2, 34 + rand() * 26, "#2c4a52", false);
  }
}

function paintMeadow(ctx, rand, twin) {
  const grad = ctx.createLinearGradient(0, 448, 0, 540);
  grad.addColorStop(0, "#57a86e");
  grad.addColorStop(1, "#2c7d52");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 458);
  ctx.quadraticCurveTo(200, 442, 400, 454);
  ctx.quadraticCurveTo(520, 462, 600, 452);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  // Wildflower speckle.
  const petals = ["#ffd98a", "#ff8ab0", "#ffffff", "#c8a8ff"];
  for (let i = 0; i < 110; i++) {
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    disc(ctx, rand() * 600, 462 + rand() * 74, 1.4 + rand() * 1.6,
      petals[i % petals.length]);
  }
  ctx.globalAlpha = 1;
  // A winding fairground path.
  ctx.strokeStyle = "rgba(240,220,180,0.75)";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(286, 540);
  ctx.quadraticCurveTo(310, 506, 296, 484);
  ctx.quadraticCurveTo(284, 466, 300, 454);
  ctx.stroke();

  paintTent(ctx, 96, 502, twin ? "#2a8fb0" : "#e8544e");
  // Crates and barrels waiting by the cottage.
  for (const [cx, cy, s] of [[408, 500, 1], [434, 504, 0.8], [420, 478, 0.72]]) {
    fillRoundRect(ctx, cx - 17 * s, cy - 26 * s, 34 * s, 26 * s, 4, "#a8743c");
    ctx.strokeStyle = "rgba(90,58,28,0.8)";
    ctx.lineWidth = 2.4;
    ctx.strokeRect(cx - 17 * s, cy - 26 * s, 34 * s, 26 * s);
    strokeLine(ctx, cx - 17 * s, cy - 26 * s, cx + 17 * s, cy, "rgba(90,58,28,0.7)", 2.2);
    strokeLine(ctx, cx + 17 * s, cy - 26 * s, cx - 17 * s, cy, "rgba(90,58,28,0.7)", 2.2);
  }
  paintCottage(ctx, twin);
  // Festival bunting strung across the meadow (one flag differs).
  strokeLine(ctx, 176, 500, 176, 452, "#4a3220", 4);
  strokeLine(ctx, 424, 500, 424, 452, "#4a3220", 4);
  bunting(ctx, 176, 454, 424, 454, 26, 11,
    ["#e8544e", "#ffc95e", "#2a9d8f", "#63b8e0", "#ff8ab0"],
    twin ? { 5: "#ff5ea8" } : null);
  // Fairgoers watching the sky.
  personFigure(ctx, 232, 524, 0.62, "#2a6e9e", { hat: "cap", hatColour: "#e8544e" });
  personFigure(ctx, 262, 528, 0.52, "#e86a9e", { hat: "bobble", hatColour: "#ffd98a", flip: true });
  personFigure(ctx, 372, 522, 0.6, "#7a3b8c", { hat: "bowler", scarf: "#7ae0c8" });
  // The fairground cat on a fence post (a difference: gone in B).
  strokeLine(ctx, 150, 532, 150, 492, "#6e4a2c", 6);
  strokeLine(ctx, 128, 506, 172, 506, "#6e4a2c", 4);
  if (!twin) sittingCat(ctx, 150, 484, 0.78, "#2b2140", true);
  // A big shade tree, left foreground.
  paintRoundTree(ctx, 16, 540, 0.85, "#2c7d52", "#57a86e");
  paintRoundTree(ctx, 566, 542, 0.95, "#2c7d52", "#57a86e");
}

function paintTent(ctx, x, baseY, stripe) {
  ellipse(ctx, x, baseY + 4, 56, 8, "rgba(20,60,40,0.4)");
  // Striped circus tent: cone roof over a drum wall.
  ctx.fillStyle = "#fff3e0";
  ctx.fillRect(x - 44, baseY - 34, 88, 34);
  ctx.fillStyle = stripe;
  for (let i = 0; i < 4; i++) ctx.fillRect(x - 44 + i * 22, baseY - 34, 11, 34);
  polygon(ctx, [[x - 52, baseY - 32], [x + 52, baseY - 32], [x, baseY - 84]], "#fff3e0");
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 52, baseY - 32); ctx.lineTo(x + 52, baseY - 32);
  ctx.lineTo(x, baseY - 84); ctx.closePath(); ctx.clip();
  ctx.fillStyle = stripe;
  for (const off of [-40, -14, 14, 40]) {
    polygon(ctx, [[x + off - 8, baseY - 30], [x + off + 8, baseY - 30],
      [x + off * 0.18, baseY - 84]], stripe);
  }
  ctx.restore();
  strokeLine(ctx, x, baseY - 84, x, baseY - 100, "#4a3220", 3);
  polygon(ctx, [[x, baseY - 100], [x + 20, baseY - 94], [x, baseY - 88]], stripe);
  // Arched doorway, warm inside.
  ctx.fillStyle = "#5e3a20";
  ctx.beginPath();
  ctx.arc(x, baseY - 16, 13, Math.PI, 0);
  ctx.lineTo(x + 13, baseY); ctx.lineTo(x - 13, baseY); ctx.closePath(); ctx.fill();
  glow(ctx, x, baseY - 14, 20, "#ffc95e", 0.5);
}

function paintCottage(ctx, twin) {
  const x = 448, baseY = 502;
  ellipse(ctx, x + 38, baseY + 4, 58, 8, "rgba(20,60,40,0.4)");
  ctx.fillStyle = "#f2e3c8";
  ctx.fillRect(x, baseY - 52, 76, 52);
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(x, baseY - 52, 26, 52);
  polygon(ctx, [[x - 8, baseY - 50], [x + 84, baseY - 50], [x + 38, baseY - 86]], "#b84a52");
  polygon(ctx, [[x - 8, baseY - 50], [x + 38, baseY - 86], [x + 20, baseY - 50]],
    "rgba(255,255,255,0.28)");
  ctx.fillStyle = "#8a5a52";
  ctx.fillRect(x + 56, baseY - 84, 13, 26);
  // One window is a difference: lit in A, dark in B.
  windowPane(ctx, x + 10, baseY - 42, 17, 21, true, "#5e4030");
  windowPane(ctx, x + 48, baseY - 42, 17, 21, !twin, "#5e4030");
  fillRoundRect(ctx, x + 30, baseY - 34, 17, 34, 7, "#6e4a2c");
  disc(ctx, x + 43, baseY - 17, 2.2, "#ffd98a");
  // Flower boxes under the windows.
  for (const fx of [x + 8, x + 46]) {
    fillRoundRect(ctx, fx, baseY - 20, 21, 7, 3, "#6e4a2c");
    for (let i = 0; i < 4; i++) {
      disc(ctx, fx + 4 + i * 5, baseY - 22, 3, i % 2 ? "#ff8ab0" : "#e8544e");
    }
  }
}

function paintRoundTree(ctx, x, baseY, s, dark, light) {
  ctx.fillStyle = "#5e4030";
  ctx.fillRect(x - 5 * s, baseY - 52 * s, 10 * s, 52 * s);
  const blobs = [[0, -92, 44], [-34, -72, 32], [34, -74, 34], [-16, -112, 30], [20, -110, 28]];
  for (const [bx, by, br] of blobs) {
    disc(ctx, x + bx * s, baseY + by * s, br * s, dark);
  }
  for (const [bx, by, br] of blobs) {
    disc(ctx, x + (bx - 8) * s, baseY + (by - 8) * s, br * 0.62 * s, light);
  }
}

// One hot-air balloon: striped envelope, ropes, wicker basket.
// `emblem` is "dots" | "moon" | "star" | null; `far` shrinks detail.
function balloon(ctx, x, y, r, palette, emblem, far = false) {
  const ry = r * 1.12;
  ellipse(ctx, x, y + ry + r * 0.62, r * 0.5, r * 0.1, "rgba(30,16,60,0.18)");
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, r, ry, 0, 0, Math.PI * 2);
  ctx.clip();
  const bands = 7;
  for (let i = 0; i < bands; i++) {
    const bx = x - r + (i * 2 * r) / bands;
    ctx.fillStyle = palette[i % palette.length];
    ctx.fillRect(bx, y - ry, (2 * r) / bands + 1, ry * 2);
  }
  // Shading: lit left, shadowed right and underneath.
  const shade = ctx.createLinearGradient(x - r, 0, x + r, 0);
  shade.addColorStop(0, "rgba(255,255,255,0.38)");
  shade.addColorStop(0.45, "rgba(255,255,255,0)");
  shade.addColorStop(1, "rgba(20,10,50,0.34)");
  ctx.fillStyle = shade;
  ctx.fillRect(x - r, y - ry, r * 2, ry * 2);
  const under = ctx.createLinearGradient(0, y, 0, y + ry);
  under.addColorStop(0, "rgba(20,10,50,0)");
  under.addColorStop(1, "rgba(20,10,50,0.30)");
  ctx.fillStyle = under;
  ctx.fillRect(x - r, y, r * 2, ry);
  if (emblem === "dots") {
    for (const [dx, dy] of [[-0.42, -0.3], [0.1, -0.48], [0.45, -0.12],
      [-0.18, 0.12], [0.32, 0.34], [-0.48, 0.38]]) {
      disc(ctx, x + dx * r, y + dy * ry, r * 0.13, "rgba(255,255,255,0.85)");
    }
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(43,33,64,0.55)";
  ctx.lineWidth = Math.max(1.4, r * 0.045);
  ctx.beginPath();
  ctx.ellipse(x, y, r, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
  if (emblem === "moon") crescentMoon(ctx, x, y + 6, r * 0.34, "#ffe9a3", false);
  if (emblem === "star") {
    glow(ctx, x, y + 6, r * 0.6, "#ffe9a3", 0.6);
    starShape(ctx, x, y + 6, r * 0.36, "#ffe9a3");
  }
  // Mouth, ropes and basket.
  const mouthY = y + ry * 0.94;
  const basketY = mouthY + r * 0.52;
  const basketW = r * 0.62, basketH = r * 0.5;
  ctx.strokeStyle = "rgba(60,40,24,0.85)";
  ctx.lineWidth = Math.max(1.2, r * 0.04);
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + s * r * 0.34, mouthY - r * 0.1);
    ctx.lineTo(x + s * basketW * 0.5, basketY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + s * r * 0.12, mouthY);
    ctx.lineTo(x + s * basketW * 0.28, basketY);
    ctx.stroke();
  }
  ellipse(ctx, x, mouthY, r * 0.3, r * 0.1, "#4a3220");
  if (!far) {
    // Burner flame.
    glow(ctx, x, mouthY + r * 0.16, r * 0.34, "#ffb340", 0.75);
    polygon(ctx, [[x - r * 0.09, basketY], [x + r * 0.09, basketY],
      [x, mouthY + r * 0.04]], "#ff9a3c");
    polygon(ctx, [[x - r * 0.045, basketY], [x + r * 0.045, basketY],
      [x, mouthY + r * 0.16]], "#ffe9a3");
  }
  // Wicker basket with weave lines and sandbags.
  ctx.fillStyle = "#a8743c";
  polygon(ctx, [[x - basketW / 2, basketY], [x + basketW / 2, basketY],
    [x + basketW * 0.4, basketY + basketH], [x - basketW * 0.4, basketY + basketH]],
    "#a8743c");
  ctx.strokeStyle = "rgba(90,58,28,0.8)";
  ctx.lineWidth = Math.max(1.1, r * 0.035);
  for (let i = 1; i <= 3; i++) {
    const ly = basketY + (basketH * i) / 4;
    const inset = basketW * 0.1 * (i / 4);
    ctx.beginPath();
    ctx.moveTo(x - basketW / 2 + inset, ly);
    ctx.lineTo(x + basketW / 2 - inset, ly);
    ctx.stroke();
  }
  fillRoundRect(ctx, x - basketW / 2 - 2, basketY - 4, basketW + 4, 7, 3, "#7a5230");
  if (!far) {
    for (const s of [-1, 1]) {
      ellipse(ctx, x + s * (basketW / 2 + 3), basketY + basketH * 0.42,
        r * 0.11, r * 0.16, "#c8a06e");
    }
  }
  return { basketY, basketW, basketH };
}

function paintHeroBalloon(ctx, twin) {
  // The great balloon, centre stage. Its centre stripe is a
  // difference: crimson in A, teal in B.
  const x = 300, y = 182, r = 80;
  const palette = twin
    ? ["#e8544e", "#fff3e0", "#2a9d8f", "#fff3e0"]
    : ["#e8544e", "#fff3e0", "#c8283c", "#fff3e0"];
  const { basketY } = balloon(ctx, x, y, r, palette, null);
  // Golden sun emblem low on the envelope.
  glow(ctx, x, y + 44, 40, "#ffc95e", 0.5);
  disc(ctx, x, y + 44, 19, "#ffc95e");
  disc(ctx, x, y + 44, 13, "#ffe9a3");
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    strokeLine(ctx, x + Math.cos(a) * 22, y + 44 + Math.sin(a) * 22,
      x + Math.cos(a) * 30, y + 44 + Math.sin(a) * 30, "#ffc95e", 4);
  }
  // The pilot, waving from the basket.
  disc(ctx, x - 12, basketY - 14, 10, "#f2c49b");
  ctx.fillStyle = "#2a6e9e";
  ctx.beginPath(); ctx.arc(x - 12, basketY - 18, 10.6, Math.PI, 0); ctx.closePath(); ctx.fill();
  ellipse(ctx, x - 12, basketY - 18, 14, 3.4, "#2a6e9e");
  disc(ctx, x - 8.4, basketY - 13, 1.6, "#2b2140");
  disc(ctx, x - 4.6, basketY - 9.4, 2.6, "rgba(255,140,140,0.6)");
  ctx.strokeStyle = "#e8544e";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 2, basketY - 4);
  ctx.quadraticCurveTo(x + 14, basketY - 16, x + 20, basketY - 34);
  ctx.stroke();
  disc(ctx, x + 20, basketY - 36, 4.4, "#f2c49b");
  // A pennant flying from the basket (a difference: gold in A,
  // pink in B).
  const flag = twin ? "#ff5ea8" : "#ffc95e";
  strokeLine(ctx, x + 26, basketY + 6, x + 26, basketY - 30, "#4a3220", 3);
  polygon(ctx, [[x + 26, basketY - 30], [x + 58, basketY - 22],
    [x + 26, basketY - 13]], flag);
  sparkle(ctx, x - 66, y - 70, 7, "#ffe9c9");
  sparkle(ctx, x + 74, y + 30, 6, "#ffffff");
}

function paintFallingPetals(ctx, rand) {
  const colours = ["#ffb8c9", "#ffd98a", "#ffffff"];
  for (let i = 0; i < 46; i++) {
    ctx.globalAlpha = 0.35 + rand() * 0.5;
    ellipse(ctx, rand() * 600, 120 + rand() * 400, 3.4, 2,
      colours[i % colours.length], rand() * 3);
  }
  ctx.globalAlpha = 1;
}
