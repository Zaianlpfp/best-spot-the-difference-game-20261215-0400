// paint-atlas-b.js — scenes 16–18 of the 24-scene edition:
// The Sakura Tea Garden, The Clockwork Toy Shop and
// The Rainbow Waterfall. Twelve hidden differences in each.

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, sparkle, cloud, crescentMoon, bunting, windowPane,
  pineTree, sittingCat, personFigure, starShape, finishPainting,
  hexWithAlpha, fishShape,
} from "./paint-kit.js";
import { paintFox } from "./paint-atlas-a.js";

// ------------------------------------------------------------------
// 16. The Sakura Tea Garden — blossom, a pagoda and koi.
// ------------------------------------------------------------------
export function paintSakura(ctx, variant) {
  const rand = seededRandom(20260401);
  const twin = variant === "B";

  verticalSky(ctx, [[0, "#3a2a6e"], [0.38, "#8c5a8c"], [0.68, "#e89ab0"], [1, "#ffd9c9"]], 600, 440);
  for (let i = 0; i < 36; i++) {
    ctx.globalAlpha = 0.25 + rand() * 0.55;
    disc(ctx, rand() * 600, rand() * 110, 0.7 + rand() * 1.3, "#ffffff");
  }
  ctx.globalAlpha = 1;
  // The rising sun (a difference: its rays vanish in B).
  glow(ctx, 522, 72, 74, "#ffb36b", 0.7);
  if (!twin) {
    ctx.strokeStyle = "rgba(255,201,94,0.85)";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      ctx.beginPath();
      ctx.moveTo(522 + Math.cos(a) * 40, 72 + Math.sin(a) * 40);
      ctx.lineTo(522 + Math.cos(a) * 54, 72 + Math.sin(a) * 54);
      ctx.stroke();
    }
  }
  disc(ctx, 522, 72, 31, "#ffe9a3");
  disc(ctx, 522, 72, 24, "#fff3cf");
  cloud(ctx, 330, 84, 0.7, "#ffd9e4", 0.75);
  cloud(ctx, 120, 150, 0.55, "#ffc9d9", 0.65);

  // A snow-capped mountain far away.
  polygon(ctx, [[196, 400], [330, 238], [464, 400]], "#6e5a9e");
  polygon(ctx, [[292, 288], [330, 238], [368, 288], [346, 300], [330, 286], [314, 300]], "#fff3f6");
  polygon(ctx, [[196, 400], [330, 238], [330, 400]], "rgba(255,255,255,0.12)");
  // Garden hills.
  ctx.fillStyle = "#3d7d5e";
  ctx.beginPath();
  ctx.moveTo(0, 424);
  ctx.quadraticCurveTo(160, 384, 330, 412);
  ctx.quadraticCurveTo(480, 434, 600, 404);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#2c6e4e";
  ctx.beginPath();
  ctx.moveTo(0, 458);
  ctx.quadraticCurveTo(220, 428, 420, 452);
  ctx.quadraticCurveTo(530, 464, 600, 448);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();

  paintPagoda(ctx, twin);
  paintTorii(ctx, twin);
  // Cherry trees: one great tree right, one smaller left.
  paintCherryTree(ctx, 492, 452, 1.18, twin, rand);
  paintCherryTree(ctx, 196, 446, 0.72, false, rand);
  // A wind chime in the branches (a difference: its colour).
  strokeLine(ctx, 332, 196, 332, 218, "#5e4030", 2.4);
  const chime = twin ? "#63b8e0" : "#ff8ab0";
  fillRoundRect(ctx, 320, 218, 24, 20, 8, chime);
  disc(ctx, 327, 225, 3.4, "#ffffff");
  for (let i = -1; i <= 1; i++) {
    strokeLine(ctx, 332 + i * 7, 238, 332 + i * 9, 262, "rgba(255,243,224,0.85)", 2);
    disc(ctx, 332 + i * 9, 266, 3.6, chime);
  }
  // A crane crossing the sky (a difference: gone in B).
  if (!twin) paintCrane(ctx, 456, 296);

  // The koi pond.
  const pond = ctx.createLinearGradient(0, 446, 0, 540);
  pond.addColorStop(0, "#3a9db8");
  pond.addColorStop(1, "#1d6e8c");
  ctx.fillStyle = pond;
  ctx.beginPath();
  ctx.moveTo(0, 478);
  ctx.quadraticCurveTo(180, 448, 360, 468);
  ctx.quadraticCurveTo(500, 482, 600, 466);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.8)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(2, 480);
  ctx.quadraticCurveTo(180, 450, 360, 470);
  ctx.quadraticCurveTo(500, 484, 598, 468);
  ctx.stroke();
  for (let i = 0; i < 34; i++) {
    ctx.globalAlpha = 0.3 + rand() * 0.5;
    const px = rand() * 600, py = 478 + rand() * 56;
    strokeLine(ctx, px - 12, py, px + 12, py, "#bfe8ff", 2.2);
  }
  ctx.globalAlpha = 1;
  // Lily pads, one with a frog (a difference: the frog hops away).
  for (const [lx, ly, lr] of [[142, 504, 26], [452, 516, 30], [356, 528, 22], [64, 528, 20]]) {
    ctx.fillStyle = "#2c9d5e";
    ctx.beginPath();
    ctx.ellipse(lx, ly, lr, lr * 0.42, 0, 0.3, Math.PI * 2 - 0.3);
    ctx.lineTo(lx, ly);
    ctx.closePath();
    ctx.fill();
    ellipse(ctx, lx - lr * 0.3, ly - 2, lr * 0.4, lr * 0.16, "rgba(255,255,255,0.25)");
  }
  disc(ctx, 452, 508, 7, "#ff8ab0");
  disc(ctx, 452, 505, 4, "#ffd9e4");
  if (!twin) paintFrog(ctx, 142, 496);
  // Koi drifting under the surface (one is a difference).
  fishShape(ctx, 208, 490, 1.05, twin ? "#63b8e0" : "#f28c2e", { stripe: "#ffffff" });
  fishShape(ctx, 300, 516, 0.9, "#ffffff", { flip: true, stripe: "#e8544e" });
  fishShape(ctx, 516, 492, 0.8, "#f2a541", { flip: true });
  fishShape(ctx, 96, 522, 0.75, "#e86a9e", {});

  paintBridge(ctx, twin);
  // Stone lanterns on both banks (one glow is a difference).
  paintStoneLantern(ctx, 92, 452, twin ? "#7ae0c8" : "#ffc95e");
  paintStoneLantern(ctx, 556, 446, "#ffc95e");
  // A cat asleep under the great tree (a difference: gone in B).
  if (!twin) sittingCat(ctx, 522, 458, 0.92, "#3a2a4e", false);
  // Falling petals everywhere.
  for (let i = 0; i < 70; i++) {
    ctx.globalAlpha = 0.45 + rand() * 0.55;
    ellipse(ctx, rand() * 600, 90 + rand() * 430, 4.6, 2.8,
      ["#ffb8c9", "#ffd9e4", "#ff9eb8"][i % 3], rand() * 3);
  }
  ctx.globalAlpha = 1;
  finishPainting(ctx, rand, "rgba(52,20,60,0.24)");
}

function paintPagoda(ctx, twin) {
  const x = 118, baseY = 448;
  ellipse(ctx, x, baseY + 6, 84, 11, "rgba(20,60,40,0.45)");
  const tiers = [
    { w: 104, h: 74, roof: 132 },
    { w: 84, h: 64, roof: 110 },
    { w: 64, h: 56, roof: 90 },
  ];
  let y = baseY;
  for (const tier of tiers) {
    ctx.fillStyle = "#f2e3c8";
    ctx.fillRect(x - tier.w / 2, y - tier.h, tier.w, tier.h);
    ctx.fillStyle = "rgba(200,120,90,0.35)";
    ctx.fillRect(x - tier.w / 2, y - tier.h, tier.w * 0.3, tier.h);
    // Windows and a door on the ground tier.
    windowPane(ctx, x - tier.w / 2 + 12, y - tier.h + 16, 18, 26, true, "#7a3b2e");
    windowPane(ctx, x + tier.w / 2 - 30, y - tier.h + 16, 18, 26, true, "#7a3b2e");
    // Curved roof with upturned eaves.
    ctx.fillStyle = "#8c2e3e";
    ctx.beginPath();
    ctx.moveTo(x - tier.roof / 2, y - tier.h + 4);
    ctx.quadraticCurveTo(x - tier.roof / 2 + 14, y - tier.h - 26, x, y - tier.h - 34);
    ctx.quadraticCurveTo(x + tier.roof / 2 - 14, y - tier.h - 26, x + tier.roof / 2, y - tier.h + 4);
    ctx.quadraticCurveTo(x, y - tier.h - 12, x - tier.roof / 2, y - tier.h + 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#5e1f2c";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - tier.roof / 2, y - tier.h + 4);
    ctx.quadraticCurveTo(x, y - tier.h - 12, x + tier.roof / 2, y - tier.h + 4);
    ctx.stroke();
    for (const side of [-1, 1]) {
      disc(ctx, x + side * tier.roof / 2, y - tier.h + 2, 4.6, "#ffc95e");
    }
    y -= tier.h + 30;
  }
  // Door.
  fillRoundRect(ctx, x - 15, baseY - 52, 30, 52, 12, "#7a3b2e");
  disc(ctx, x + 8, baseY - 26, 3, "#ffc95e");
  // Golden finial (a difference: its colour).
  const finial = twin ? "#63b8e0" : "#ffc95e";
  strokeLine(ctx, x, y + 26, x, y - 6, "#5e4030", 4);
  disc(ctx, x, y - 12, 8, finial);
  disc(ctx, x, y - 26, 5.6, finial);
  polygon(ctx, [[x - 5, y - 30], [x + 5, y - 30], [x, y - 46]], finial);
  glow(ctx, x, y - 18, 26, finial, 0.5);
}

function paintTorii(ctx, twin) {
  const x = 532, baseY = 404;
  ellipse(ctx, x, baseY + 4, 56, 8, "rgba(20,60,40,0.4)");
  ctx.fillStyle = "#c8283c";
  ctx.fillRect(x - 34, baseY - 118, 13, 118);
  ctx.fillRect(x + 21, baseY - 118, 13, 118);
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  ctx.fillRect(x - 34, baseY - 118, 4.4, 118);
  ctx.fillRect(x + 21, baseY - 118, 4.4, 118);
  // Double lintels, the top one gently curved.
  ctx.fillStyle = "#a81f30";
  ctx.beginPath();
  ctx.moveTo(x - 58, baseY - 132);
  ctx.quadraticCurveTo(x, baseY - 146, x + 58, baseY - 132);
  ctx.lineTo(x + 54, baseY - 116);
  ctx.quadraticCurveTo(x, baseY - 128, x - 54, baseY - 116);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#c8283c";
  ctx.fillRect(x - 44, baseY - 100, 88, 10);
  ctx.fillRect(x - 5, baseY - 116, 10, 16);
  // A hanging banner (a difference: its colour).
  const banner = twin ? "#2a9d8f" : "#ffc95e";
  fillRoundRect(ctx, x - 13, baseY - 100, 26, 44, 4, banner);
  disc(ctx, x, baseY - 82, 8, "#fff6e6");
  disc(ctx, x, baseY - 82, 4.6, "#c8283c");
  polygon(ctx, [[x - 13, baseY - 56], [x + 13, baseY - 56], [x, baseY - 44]], banner);
}

function paintCherryTree(ctx, x, baseY, s, twin, rand) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(s, s);
  ellipse(ctx, 0, 6, 84, 11, "rgba(20,60,40,0.4)");
  ctx.strokeStyle = "#5e4030";
  ctx.lineCap = "round";
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-8, -90, 6, -168);
  ctx.stroke();
  ctx.lineWidth = 11;
  for (const [ex, ey] of [[-72, -196], [64, -210], [-30, -238], [44, -248], [0, -262]]) {
    ctx.beginPath();
    ctx.moveTo(2, -150);
    ctx.quadraticCurveTo(ex * 0.5, -190, ex, ey);
    ctx.stroke();
  }
  // Blossom canopy: layered pink clouds. One cluster is a
  // difference (pink → violet) on the great tree.
  const blobs = [
    [-78, -212, 46], [70, -226, 48], [-34, -256, 52], [48, -266, 50],
    [2, -292, 54], [-96, -176, 36], [98, -188, 38], [0, -228, 56],
  ];
  blobs.forEach(([bx, by, br], i) => {
    const isDiff = twin && i === 1;
    disc(ctx, bx, by, br, isDiff ? "#9a5fd0" : "#f2a8c0");
    disc(ctx, bx - br * 0.3, by - br * 0.32, br * 0.66, isDiff ? "#b888e8" : "#ffc9d9");
    disc(ctx, bx + br * 0.34, by + br * 0.2, br * 0.5, isDiff ? "#7a3b8c" : "#e889ac");
  });
  for (let i = 0; i < 60; i++) {
    const bx = (rand() - 0.5) * 230, by = -300 + rand() * 140;
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    disc(ctx, bx, by, 2.4 + rand() * 2.6, rand() > 0.5 ? "#fff0f4" : "#ff9eb8");
  }
  ctx.globalAlpha = 1;
  // Fallen petals carpeting the grass.
  for (let i = 0; i < 34; i++) {
    ctx.globalAlpha = 0.4 + rand() * 0.5;
    ellipse(ctx, (rand() - 0.5) * 190, 4 + rand() * 16, 5, 2.6, "#ffb8c9", rand());
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function paintCrane(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ellipse(ctx, 0, 0, 30, 11, "#ffffff");
  ellipse(ctx, -4, 3, 20, 8, "#e8eefc");
  // Long neck and red crown.
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(24, -4);
  ctx.quadraticCurveTo(44, -16, 52, -30);
  ctx.stroke();
  disc(ctx, 54, -32, 8, "#ffffff");
  disc(ctx, 54, -38, 4.6, "#e02e4e");
  polygon(ctx, [[60, -34], [78, -30], [60, -27]], "#2b2140");
  disc(ctx, 57, -33, 2, "#241a42");
  // Great wing raised.
  ctx.fillStyle = "#f4f8ff";
  ctx.beginPath();
  ctx.moveTo(-6, -6);
  ctx.quadraticCurveTo(-30, -52, -66, -58);
  ctx.quadraticCurveTo(-44, -30, -34, -8);
  ctx.quadraticCurveTo(-20, 2, -6, -6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#2b2140";
  ctx.beginPath();
  ctx.moveTo(-66, -58);
  ctx.quadraticCurveTo(-50, -44, -42, -26);
  ctx.quadraticCurveTo(-56, -34, -66, -58);
  ctx.closePath();
  ctx.fill();
  // Trailing legs.
  strokeLine(ctx, -26, 4, -58, 14, "#2b2140", 3.4);
  strokeLine(ctx, -24, 8, -54, 22, "#2b2140", 3.4);
  ctx.restore();
}

function paintFrog(ctx, x, y) {
  ellipse(ctx, x, y + 8, 17, 10, "#57b56e");
  ellipse(ctx, x, y + 11, 11, 6.4, "#d8f2c8");
  disc(ctx, x - 8, y - 2, 6, "#57b56e");
  disc(ctx, x + 8, y - 2, 6, "#57b56e");
  disc(ctx, x - 8, y - 3, 3.6, "#ffffff");
  disc(ctx, x + 8, y - 3, 3.6, "#ffffff");
  disc(ctx, x - 8, y - 3, 1.9, "#241a42");
  disc(ctx, x + 8, y - 3, 1.9, "#241a42");
  disc(ctx, x - 13, y + 6, 3.6, "rgba(255,150,170,0.6)");
  disc(ctx, x + 13, y + 6, 3.6, "rgba(255,150,170,0.6)");
  ctx.strokeStyle = "rgba(30,90,50,0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y + 5, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
}

function paintBridge(ctx, twin) {
  // Arched vermilion bridge over the pond.
  const deckY = (t) => 446 - Math.sin(t * Math.PI) * 52;
  ctx.fillStyle = "#a81f30";
  ctx.beginPath();
  ctx.moveTo(178, 452);
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    ctx.lineTo(178 + t * 244, deckY(t));
  }
  ctx.lineTo(422, 470);
  ctx.quadraticCurveTo(300, 428, 178, 470);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#c8283c";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const px = 178 + t * 244, py = deckY(t) - 34;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const px = 178 + t * 244;
    strokeLine(ctx, px, deckY(t) - 2, px, deckY(t) - 34, "#c8283c", 6);
    disc(ctx, px, deckY(t) - 38, 5, "#ffc95e");
  }
  // Planks.
  ctx.strokeStyle = "rgba(90,16,28,0.65)";
  ctx.lineWidth = 3;
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    const px = 178 + t * 244;
    ctx.beginPath();
    ctx.moveTo(px, deckY(t) + 2);
    ctx.lineTo(px, deckY(t) + 16);
    ctx.stroke();
  }
  // A lantern at the crest (a difference: its colour).
  const lantern = twin ? "#7ae0c8" : "#ffc95e";
  strokeLine(ctx, 300, deckY(0.5) - 34, 300, deckY(0.5) - 56, "#5e4030", 4);
  glow(ctx, 300, deckY(0.5) - 66, 34, lantern, 0.8);
  fillRoundRect(ctx, 288, deckY(0.5) - 80, 24, 28, 9, lantern);
  strokeLine(ctx, 294, deckY(0.5) - 80, 294, deckY(0.5) - 52, "rgba(140,80,30,0.6)", 2.4);
  strokeLine(ctx, 306, deckY(0.5) - 80, 306, deckY(0.5) - 52, "rgba(140,80,30,0.6)", 2.4);
  // A visitor with a parasol (a difference: its colour).
  personFigure(ctx, 394, deckY(0.885) + 2, 0.78, "#7a3b8c",
    { hat: "bobble", hatColour: "#ffd9e4", flip: true, scarf: "#ff8ab0" });
  const parasol = twin ? "#63b8e0" : "#e8544e";
  strokeLine(ctx, 394, deckY(0.885) - 44, 386, deckY(0.885) - 84, "#5e4030", 3.4);
  ctx.fillStyle = parasol;
  ctx.beginPath();
  ctx.arc(386, deckY(0.885) - 80, 40, Math.PI, 0);
  ctx.quadraticCurveTo(386, deckY(0.885) - 66, 346, deckY(0.885) - 80);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.moveTo(386, deckY(0.885) - 120);
  ctx.quadraticCurveTo(368, deckY(0.885) - 96, 360, deckY(0.885) - 78);
  ctx.quadraticCurveTo(376, deckY(0.885) - 84, 386, deckY(0.885) - 80);
  ctx.closePath();
  ctx.fill();
  disc(ctx, 386, deckY(0.885) - 122, 4, "#ffc95e");
}

function paintStoneLantern(ctx, x, baseY, glowColour) {
  ellipse(ctx, x, baseY + 4, 30, 7, "rgba(20,60,40,0.45)");
  ctx.fillStyle = "#8a94a8";
  polygon(ctx, [[x - 20, baseY], [x + 20, baseY], [x + 12, baseY - 12], [x - 12, baseY - 12]], "#8a94a8");
  ctx.fillRect(x - 7, baseY - 44, 14, 34);
  fillRoundRect(ctx, x - 19, baseY - 50, 38, 9, 4, "#7a8498");
  fillRoundRect(ctx, x - 16, baseY - 78, 32, 28, 5, "#9aa4b8");
  glow(ctx, x, baseY - 64, 30, glowColour, 0.8);
  fillRoundRect(ctx, x - 10, baseY - 73, 20, 18, 4, glowColour);
  disc(ctx, x - 3, baseY - 68, 3, "#ffffff");
  polygon(ctx, [[x - 26, baseY - 76], [x + 26, baseY - 76], [x, baseY - 100]], "#7a8498");
  disc(ctx, x, baseY - 104, 5.6, "#8a94a8");
}

// ------------------------------------------------------------------
// 17. The Clockwork Toy Shop — shelves of wonders.
// ------------------------------------------------------------------
export function paintToyShop(ctx, variant) {
  const rand = seededRandom(555111);
  const twin = variant === "B";

  // Warm wall with wainscot and a patterned frieze.
  verticalSky(ctx, [[0, "#f7e3c2"], [0.7, "#f2d3a4"], [1, "#e8bd86"]], 600, 452);
  ctx.fillStyle = "#c98a5e";
  ctx.fillRect(0, 0, 600, 34);
  for (let i = 0; i < 15; i++) {
    starShape(ctx, 22 + i * 40, 17, 8, i % 2 ? "#ffc95e" : "#ff8ab0");
  }
  ctx.fillStyle = "#a8743c";
  ctx.fillRect(0, 436, 600, 16);
  // Floorboards.
  const floor = ctx.createLinearGradient(0, 452, 0, 540);
  floor.addColorStop(0, "#b57f45");
  floor.addColorStop(1, "#8a5a2c");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 452, 600, 88);
  ctx.strokeStyle = "rgba(90,58,28,0.55)";
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 76 - 40, 540);
    ctx.lineTo(i * 76 + 30, 452);
    ctx.stroke();
  }
  // A round rug (the cat's spot).
  ellipse(ctx, 262, 506, 128, 27, "#a81f30");
  ellipse(ctx, 262, 506, 104, 21, "#c8283c");
  ellipse(ctx, 262, 506, 76, 15, "#e8a13c");
  ellipse(ctx, 262, 506, 46, 9.6, "#f2d8a0");

  // Window with the night outside (a difference: moon → star).
  fillRoundRect(ctx, 30, 74, 108, 150, 12, "#8a6238");
  const night = ctx.createLinearGradient(0, 82, 0, 216);
  night.addColorStop(0, "#1b2450");
  night.addColorStop(1, "#3a4a8c");
  ctx.fillStyle = night;
  fillRoundRect(ctx, 38, 82, 92, 134, 8, "#232c5c");
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(38, 82, 92, 134, 8);
  ctx.clip();
  ctx.fillStyle = night;
  ctx.fillRect(38, 82, 92, 134);
  for (let i = 0; i < 26; i++) {
    ctx.globalAlpha = 0.4 + rand() * 0.6;
    disc(ctx, 42 + rand() * 84, 86 + rand() * 120, 1.3, "#ffffff");
  }
  ctx.globalAlpha = 1;
  if (twin) {
    glow(ctx, 84, 130, 34, "#ffe9a3", 0.7);
    starShape(ctx, 84, 130, 19, "#ffe9a3");
  } else {
    crescentMoon(ctx, 84, 130, 19, "#ffeec2", false);
  }
  polygon(ctx, [[30, 216], [76, 168], [110, 216]], "#2c3a6e");
  polygon(ctx, [[76, 216], [112, 180], [140, 216]], "#24335e");
  ctx.restore();
  strokeLine(ctx, 84, 82, 84, 216, "#8a6238", 6);
  strokeLine(ctx, 38, 149, 130, 149, "#8a6238", 6);
  // Curtains.
  for (const side of [-1, 1]) {
    ctx.fillStyle = "#c8283c";
    ctx.beginPath();
    const cx = 84 + side * 46;
    ctx.moveTo(cx - side * 6, 74);
    ctx.quadraticCurveTo(cx + side * 16, 140, cx - side * 2, 224);
    ctx.lineTo(cx - side * 22, 224);
    ctx.quadraticCurveTo(cx - side * 14, 140, cx - side * 24, 74);
    ctx.closePath();
    ctx.fill();
  }
  // A plant on the sill.
  fillRoundRect(ctx, 66, 214, 36, 24, 5, "#c96a3c");
  for (let i = -2; i <= 2; i++) {
    ellipse(ctx, 84 + i * 11, 202 - Math.abs(i) * -4, 11, 5.4, "#2c9d5e", i * 0.5);
  }
  disc(ctx, 84, 192, 6, "#ff8ab0");
  disc(ctx, 70, 198, 4.6, "#ffc95e");
  disc(ctx, 98, 198, 4.6, "#ff8ab0");

  // Hanging lamp (a difference: its shade colour).
  strokeLine(ctx, 300, 34, 300, 58, "#5e4030", 4);
  const shade = twin ? "#ff8ab0" : "#2a9d8f";
  glow(ctx, 300, 84, 74, "#ffc95e", 0.5);
  polygon(ctx, [[268, 92], [332, 92], [312, 56], [288, 56]], shade);
  ellipse(ctx, 300, 92, 32, 7, "#ffe9a3");
  disc(ctx, 300, 96, 8, "#fff3cf");

  // Wall clock (a difference: the hands jump).
  disc(ctx, 472, 128, 38, "#8a6238");
  disc(ctx, 472, 128, 32, "#fff6e6");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, 472 + Math.cos(a) * 26, 128 + Math.sin(a) * 26, i % 3 === 0 ? 3 : 1.8, "#7a4a2c");
  }
  const hourA = twin ? -Math.PI / 2 + 2.6 : -Math.PI / 2 + 0.5;
  const minA = twin ? -Math.PI / 2 + 5.2 : -Math.PI / 2 + 3.4;
  strokeLine(ctx, 472, 128, 472 + Math.cos(hourA) * 17, 128 + Math.sin(hourA) * 17, "#2b2140", 5);
  strokeLine(ctx, 472, 128, 472 + Math.cos(minA) * 25, 128 + Math.sin(minA) * 25, "#2b2140", 3.6);
  disc(ctx, 472, 128, 4, "#c8283c");
  // Pendulum below.
  strokeLine(ctx, 472, 164, 472 + (twin ? -14 : 14), 204, "#8a6238", 3.4);
  disc(ctx, 472 + (twin ? -15 : 15), 210, 9, "#ffc95e");

  // Bunting under the frieze.
  bunting(ctx, 150, 52, 448, 52, 20, 9,
    ["#e8544e", "#ffc95e", "#2a9d8f", "#63b8e0", "#ff8ab0"], null);

  // Shelves.
  const shelf = (y) => {
    fillRoundRect(ctx, 158, y, 414, 13, 5, "#96622f");
    ctx.fillStyle = "rgba(255,230,190,0.5)";
    ctx.fillRect(158, y, 414, 4);
    polygon(ctx, [[176, y + 13], [196, y + 13], [176, y + 34]], "#7a4a2c");
    polygon(ctx, [[554, y + 13], [534, y + 13], [554, y + 34]], "#7a4a2c");
  };
  shelf(224);
  shelf(348);

  paintTeddy(ctx, 242, 224, twin);
  paintRobot(ctx, 342, 224, twin);
  // Toy boat on the top shelf.
  ctx.save();
  ctx.translate(440, 224);
  polygon(ctx, [[-38, -8], [38, -8], [26, 0], [-26, 0]], "#c8283c");
  strokeLine(ctx, 0, -8, 0, -62, "#8a6238", 4.4);
  polygon(ctx, [[3, -60], [3, -14], [34, -14]], "#fff3e0");
  polygon(ctx, [[-3, -52], [-3, -14], [-28, -14]], "#ffd9e4");
  polygon(ctx, [[0, -62], [20, -56], [0, -50]], "#2a9d8f");
  ctx.restore();
  // Stack of alphabet blocks, top right.
  paintBlock(ctx, 516, 196, 28, "#63b8e0", "A");
  paintBlock(ctx, 516, 168, 28, "#ff8ab0", "B");
  paintBlock(ctx, 546, 196, 28, "#ffc95e", "C");

  paintTrainSet(ctx, twin);
  paintDoll(ctx, 452, 348, twin);
  // A kite leaning on the wall (a difference: its colour).
  ctx.save();
  ctx.translate(534, 292);
  ctx.rotate(0.24);
  const kiteA = twin ? "#2a9d8f" : "#e8544e";
  polygon(ctx, [[0, -52], [34, 0], [0, 58], [-34, 0]], "#ffc95e");
  polygon(ctx, [[0, -52], [34, 0], [0, 0]], kiteA);
  polygon(ctx, [[0, 58], [-34, 0], [0, 0]], kiteA);
  strokeLine(ctx, 0, -52, 0, 58, "rgba(90,58,28,0.6)", 2.4);
  strokeLine(ctx, -34, 0, 34, 0, "rgba(90,58,28,0.6)", 2.4);
  ctx.restore();
  ctx.strokeStyle = "rgba(90,58,28,0.75)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(546, 348);
  ctx.quadraticCurveTo(528, 386, 548, 420);
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const bx = 540 + Math.sin(i * 2.2) * 8, by = 366 + i * 22;
    polygon(ctx, [[bx, by], [bx - 10, by - 5], [bx - 10, by + 5]], "#ff8ab0");
    polygon(ctx, [[bx, by], [bx + 10, by - 5], [bx + 10, by + 5]], "#ff8ab0");
  }
  // A bunch of balloons tied to the shelf (one is a difference:
  // gone in B).
  const balloons = [[566, 258, "#e8544e"], [540, 240, "#63b8e0"], [574, 296, "#ffc95e"]];
  balloons.forEach(([bx, by, colour], i) => {
    if (twin && i === 2) return;
    ctx.strokeStyle = "rgba(90,58,28,0.7)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(bx, by + 26);
    ctx.quadraticCurveTo(bx - 4, by + 52, 560, 356);
    ctx.stroke();
    ellipse(ctx, bx, by, 19, 24, colour);
    ellipse(ctx, bx - 7, by - 9, 6.4, 10, "rgba(255,255,255,0.5)", -0.4);
    polygon(ctx, [[bx - 4, by + 23], [bx + 4, by + 23], [bx, by + 30]], colour);
  });

  // Counter with the till and a jar of marbles.
  fillRoundRect(ctx, 34, 424, 268, 96, 10, "#7a4a2c");
  fillRoundRect(ctx, 26, 412, 284, 18, 8, "#96622f");
  for (let i = 0; i < 4; i++) {
    fillRoundRect(ctx, 52 + i * 64, 448, 48, 52, 7, "#8a5a34");
    disc(ctx, 76 + i * 64, 474, 4, "#ffc95e");
  }
  // Till.
  fillRoundRect(ctx, 52, 366, 74, 48, 9, "#3a8c7a");
  fillRoundRect(ctx, 62, 340, 54, 32, 8, "#2a6e5e");
  fillRoundRect(ctx, 68, 346, 42, 20, 4, "#fff3cf");
  ctx.fillStyle = "#2b2140";
  ctx.font = "bold 15px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("5¢", 89, 361);
  for (let r = 0; r < 2; r++) {
    for (let i = 0; i < 4; i++) disc(ctx, 66 + i * 16, 384 + r * 15, 5, "#fff6e6");
  }
  disc(ctx, 128, 352, 9, "#ffc95e");
  // Jar of marbles.
  fillRoundRect(ctx, 246, 356, 44, 58, 10, "rgba(200,230,255,0.4)");
  const marbleColours = ["#e8544e", "#63b8e0", "#ffc95e", "#57c86e", "#ff8ab0", "#9a5fd0"];
  for (let i = 0; i < 12; i++) {
    disc(ctx, 256 + (i % 3) * 13 + (i % 2) * 3, 402 - Math.floor(i / 3) * 13, 6.4,
      marbleColours[i % marbleColours.length]);
  }
  ctx.strokeStyle = "#b8c8d8";
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.roundRect(246, 356, 44, 58, 10); ctx.stroke();
  fillRoundRect(ctx, 242, 346, 52, 13, 6, "#c8283c");
  // Alphabet blocks on the counter (one letter is a difference).
  paintBlock(ctx, 168, 384, 30, "#e8544e", twin ? "Z" : "T");
  paintBlock(ctx, 200, 384, 30, "#2a9d8f", "W");
  paintBlock(ctx, 184, 354, 30, "#ffc95e", "★");

  paintRockingHorse(ctx, twin);
  // The shop cat asleep on the rug (a difference: gone in B).
  if (!twin) {
    ctx.save();
    ctx.translate(262, 498);
    ellipse(ctx, 0, 6, 34, 15, "#e89a4e");
    ellipse(ctx, -4, 2, 24, 12, "#f2b25c");
    disc(ctx, 30, 0, 13, "#e89a4e");
    polygon(ctx, [[21, -9], [27, -10], [22, -19]], "#e89a4e");
    polygon(ctx, [[34, -11], [40, -9], [37, -19]], "#e89a4e");
    ctx.strokeStyle = "#c97a34";
    ctx.lineWidth = 3.4;
    for (const sx of [-20, -8, 4]) {
      ctx.beginPath(); ctx.moveTo(sx, -8); ctx.lineTo(sx + 3, 4); ctx.stroke();
    }
    ctx.strokeStyle = "#2b2140";
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(33, -1, 4.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    disc(ctx, 41, 4, 2.6, "#ff8ab0");
    ctx.strokeStyle = "#e89a4e";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-32, 8);
    ctx.quadraticCurveTo(-52, 12, -46, -6);
    ctx.stroke();
    ctx.restore();
  }
  finishPainting(ctx, rand, "rgba(90,50,20,0.18)");
}

function paintBlock(ctx, x, y, size, colour, letter) {
  fillRoundRect(ctx, x - size / 2, y - size / 2, size, size, 5, colour);
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(x - size / 2 + 4, y - size / 2 + 4, size - 8, size - 8, 4);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = `bold ${size * 0.58}px Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(letter, x, y + 1);
  ctx.textBaseline = "alphabetic";
}

function paintTeddy(ctx, x, baseY, twin) {
  ctx.save();
  ctx.translate(x, baseY);
  ellipse(ctx, -24, -8, 13, 9, "#a8743c", 0.5);          // feet
  ellipse(ctx, 24, -8, 13, 9, "#a8743c", -0.5);
  ellipse(ctx, -24, -9, 7, 4.6, "#e8c9a0", 0.5);
  ellipse(ctx, 24, -9, 7, 4.6, "#e8c9a0", -0.5);
  ellipse(ctx, 0, -34, 27, 30, "#b57f45");               // body
  ellipse(ctx, 0, -28, 17, 20, "#e8c9a0");               // belly
  ellipse(ctx, -30, -44, 10, 19, "#a8743c", 0.6);        // arms
  ellipse(ctx, 30, -44, 10, 19, "#a8743c", -0.6);
  disc(ctx, -21, -88, 12, "#b57f45");                    // ears
  disc(ctx, 21, -88, 12, "#b57f45");
  disc(ctx, -21, -88, 6.4, "#e8c9a0");
  disc(ctx, 21, -88, 6.4, "#e8c9a0");
  disc(ctx, 0, -76, 26, "#b57f45");                      // head
  ellipse(ctx, 0, -66, 13, 9.6, "#e8c9a0");              // muzzle
  ellipse(ctx, 0, -71, 5.4, 4, "#5e3a20");
  ctx.strokeStyle = "#5e3a20";
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, -64, 6, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  disc(ctx, -10, -82, 3.4, "#2b2140");
  disc(ctx, 10, -82, 3.4, "#2b2140");
  disc(ctx, -8.8, -83.4, 1.3, "#ffffff");
  disc(ctx, 11.2, -83.4, 1.3, "#ffffff");
  disc(ctx, -17, -70, 4.6, "rgba(255,150,150,0.55)");
  disc(ctx, 17, -70, 4.6, "rgba(255,150,150,0.55)");
  // Bow tie (a difference: its colour).
  const bow = twin ? "#2a9d8f" : "#e8544e";
  polygon(ctx, [[0, -52], [-17, -60], [-17, -44]], bow);
  polygon(ctx, [[0, -52], [17, -60], [17, -44]], bow);
  disc(ctx, 0, -52, 5, bow);
  ctx.restore();
}

function paintRobot(ctx, x, baseY, twin) {
  ctx.save();
  ctx.translate(x, baseY);
  fillRoundRect(ctx, -20, -14, 15, 14, 4, "#5e6e8c");    // feet
  fillRoundRect(ctx, 5, -14, 15, 14, 4, "#5e6e8c");
  fillRoundRect(ctx, -26, -66, 52, 54, 10, "#8a9ab8");   // body
  fillRoundRect(ctx, -26, -66, 52, 16, 8, "rgba(255,255,255,0.35)");
  fillRoundRect(ctx, -17, -56, 34, 26, 6, "#2b3a5e");    // chest screen
  // Heart meter on the screen.
  ctx.fillStyle = "#ff5e7a";
  ctx.beginPath();
  ctx.moveTo(0, -36);
  ctx.bezierCurveTo(-13, -46, -7, -56, -3, -52);
  ctx.bezierCurveTo(-1, -50, 0, -48, 0, -46);
  ctx.bezierCurveTo(0, -48, 1, -50, 3, -52);
  ctx.bezierCurveTo(7, -56, 13, -46, 0, -36);
  ctx.fill();
  for (let i = 0; i < 3; i++) disc(ctx, -12 + i * 12, -22, 4.2,
    ["#e8544e", "#ffc95e", "#57c86e"][i]);
  // Arms with claw hands.
  ctx.strokeStyle = "#5e6e8c";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-26, -56); ctx.quadraticCurveTo(-42, -40, -40, -22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, -56); ctx.quadraticCurveTo(44, -48, 46, -66); ctx.stroke();
  for (const [hx, hy] of [[-40, -20], [46, -68]]) {
    ctx.lineWidth = 4.4;
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx - 7, hy - 9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 7, hy - 9); ctx.stroke();
  }
  // Head with antenna light (a difference: its colour).
  fillRoundRect(ctx, -23, -108, 46, 40, 11, "#a8b8d0");
  fillRoundRect(ctx, -17, -100, 34, 22, 9, "#2b3a5e");
  disc(ctx, -8, -89, 5.4, "#7ae0c8");
  disc(ctx, 8, -89, 5.4, "#7ae0c8");
  disc(ctx, -8, -89, 2.4, "#123a3a");
  disc(ctx, 8, -89, 2.4, "#123a3a");
  ctx.strokeStyle = "#7ae0c8";
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(0, -82, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  disc(ctx, -26, -88, 6, "#e8544e");
  disc(ctx, 26, -88, 6, "#e8544e");
  strokeLine(ctx, 0, -108, 0, -126, "#5e6e8c", 4.4);
  const light = twin ? "#57c86e" : "#e02e4e";
  glow(ctx, 0, -132, 22, light, 0.85);
  disc(ctx, 0, -132, 7.4, light);
  disc(ctx, -2.4, -134.6, 2.6, "#ffffff");
  ctx.restore();
}

function paintTrainSet(ctx, twin) {
  const baseY = 348;
  // Track.
  strokeLine(ctx, 176, baseY - 6, 416, baseY - 6, "#5e6e8c", 4);
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = "#8a6238";
    ctx.fillRect(182 + i * 20, baseY - 4, 11, 5);
  }
  // Locomotive.
  const lx = 238;
  disc(ctx, lx - 26, baseY - 16, 13, "#2b2140");
  disc(ctx, lx + 22, baseY - 16, 13, "#2b2140");
  disc(ctx, lx - 26, baseY - 16, 6, "#c8a8ff");
  disc(ctx, lx + 22, baseY - 16, 6, "#c8a8ff");
  fillRoundRect(ctx, lx - 48, baseY - 52, 96, 30, 9, "#2a9d5e");
  fillRoundRect(ctx, lx - 48, baseY - 52, 96, 11, 5, "rgba(255,255,255,0.3)");
  fillRoundRect(ctx, lx + 12, baseY - 88, 38, 40, 7, "#2a7d4e");
  windowPane(ctx, lx + 20, baseY - 82, 22, 24, true, "#1d5e3a");
  disc(ctx, lx + 31, baseY - 66, 6.4, "#f2c49b");
  polygon(ctx, [[lx + 8, baseY - 86], [lx + 54, baseY - 86], [lx + 31, baseY - 102]], "#c8283c");
  fillRoundRect(ctx, lx - 44, baseY - 76, 15, 26, 5, "#3a3f52");
  ellipse(ctx, lx - 36, baseY - 78, 12, 5, "#5e6e8c");
  for (let i = 0; i < 3; i++) {
    ctx.globalAlpha = 0.8 - i * 0.2;
    disc(ctx, lx - 40 - i * 12, baseY - 92 - i * 13, 8 + i * 3.4, "#f4f8ff");
  }
  ctx.globalAlpha = 1;
  starShape(ctx, lx - 12, baseY - 37, 10, "#ffc95e");
  polygon(ctx, [[lx - 48, baseY - 30], [lx - 66, baseY - 14], [lx - 48, baseY - 14]], "#c8283c");
  // Carriage (a difference: its colour).
  const carriage = twin ? "#9a5fd0" : "#e86a9e";
  const cx = 356;
  strokeLine(ctx, lx + 48, baseY - 30, cx - 44, baseY - 30, "#5e6e8c", 4.4);
  disc(ctx, cx - 28, baseY - 14, 11, "#2b2140");
  disc(ctx, cx + 28, baseY - 14, 11, "#2b2140");
  disc(ctx, cx - 28, baseY - 14, 5, "#ffc95e");
  disc(ctx, cx + 28, baseY - 14, 5, "#ffc95e");
  fillRoundRect(ctx, cx - 46, baseY - 72, 92, 50, 10, carriage);
  fillRoundRect(ctx, cx - 50, baseY - 82, 100, 14, 7, "#5e3a8c");
  for (let i = 0; i < 3; i++) {
    windowPane(ctx, cx - 36 + i * 28, baseY - 64, 20, 24, true, "#5e3a8c");
  }
  disc(ctx, cx - 26, baseY - 48, 6, "#f2c49b");
  disc(ctx, cx + 2, baseY - 48, 6, "#c98a5e");
  disc(ctx, cx + 30, baseY - 48, 6, "#f2c49b");
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillRect(cx - 46, baseY - 32, 92, 6);
}

function paintDoll(ctx, x, baseY, twin) {
  ctx.save();
  ctx.translate(x, baseY);
  // Dress (a difference: its colour).
  const dress = twin ? "#2a9d8f" : "#e86a9e";
  polygon(ctx, [[0, -64], [30, 0], [-30, 0]], dress);
  polygon(ctx, [[0, -64], [12, 0], [-4, 0]], "rgba(255,255,255,0.3)");
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 7; i++) disc(ctx, -20 + i * 7, -8 - (i % 2) * 5, 3.4, "#ffffff");
  fillRoundRect(ctx, -13, -78, 26, 20, 8, dress);
  // Arms.
  ctx.strokeStyle = "#f2c49b";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-11, -72); ctx.quadraticCurveTo(-26, -58, -28, -42); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(11, -72); ctx.quadraticCurveTo(28, -64, 32, -80); ctx.stroke();
  // Head with bunches of hair.
  disc(ctx, -17, -96, 10, "#7a4a2c");
  disc(ctx, 17, -96, 10, "#7a4a2c");
  disc(ctx, -17, -104, 5, "#ff8ab0");
  disc(ctx, 17, -104, 5, "#ff8ab0");
  disc(ctx, 0, -92, 17, "#f2c49b");
  ctx.fillStyle = "#7a4a2c";
  ctx.beginPath(); ctx.arc(0, -97, 17.4, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath(); ctx.fill();
  disc(ctx, -6, -90, 2.6, "#241a42");
  disc(ctx, 6, -90, 2.6, "#241a42");
  disc(ctx, -11, -84, 4, "rgba(255,140,140,0.65)");
  disc(ctx, 11, -84, 4, "rgba(255,140,140,0.65)");
  ctx.strokeStyle = "rgba(160,70,70,0.85)";
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, -84, 5.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // A tiny teapot in her raised hand.
  ellipse(ctx, 38, -86, 11, 8.6, "#63b8e0");
  polygon(ctx, [[47, -90], [58, -96], [48, -82]], "#63b8e0");
  disc(ctx, 38, -96, 4, "#2a6e9e");
  ctx.restore();
}

function paintRockingHorse(ctx, twin) {
  const x = 462, baseY = 520;
  ellipse(ctx, x, baseY + 6, 92, 11, "rgba(90,50,20,0.4)");
  // Rockers.
  ctx.strokeStyle = "#8a5a2c";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 84, baseY - 16);
  ctx.quadraticCurveTo(x, baseY + 8, x + 84, baseY - 16);
  ctx.stroke();
  strokeLine(ctx, x - 52, baseY - 8, x - 44, baseY - 44, "#8a5a2c", 8);
  strokeLine(ctx, x + 52, baseY - 8, x + 44, baseY - 44, "#8a5a2c", 8);
  // Legs.
  ctx.strokeStyle = "#e8dcc8";
  ctx.lineWidth = 13;
  for (const [lx, bend] of [[-44, -14], [-30, 10], [34, -10], [48, 14]]) {
    ctx.beginPath();
    ctx.moveTo(x + lx, baseY - 78);
    ctx.quadraticCurveTo(x + lx + bend, baseY - 56, x + lx + bend * 1.5, baseY - 40);
    ctx.stroke();
  }
  // Body and neck.
  ellipse(ctx, x, baseY - 92, 58, 30, "#f2e8d8");
  ellipse(ctx, x - 12, baseY - 100, 34, 20, "rgba(255,255,255,0.55)");
  ctx.save();
  ctx.translate(x + 48, baseY - 116);
  ctx.rotate(0.62);
  ellipse(ctx, 0, 0, 17, 38, "#f2e8d8");
  ctx.restore();
  // Head.
  ctx.save();
  ctx.translate(x + 78, baseY - 146);
  ctx.rotate(0.5);
  ellipse(ctx, 0, 0, 30, 15, "#f2e8d8");
  ellipse(ctx, 22, 4, 13, 9.6, "#e8c9a0");
  disc(ctx, 32, 2, 3.4, "#8a5a52");
  disc(ctx, -2, -6, 3.6, "#241a42");
  disc(ctx, -0.8, -7.4, 1.4, "#ffffff");
  polygon(ctx, [[-18, -10], [-10, -12], [-16, -26]], "#e8dcc8");
  polygon(ctx, [[-6, -13], [2, -13], [-3, -27]], "#e8dcc8");
  // Bridle.
  ctx.strokeStyle = "#c8283c";
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.moveTo(14, -10); ctx.lineTo(16, 12); ctx.stroke();
  disc(ctx, 15, 1, 4.6, "#ffc95e");
  ctx.restore();
  // Mane and tail in rainbow strands.
  const maneColours = ["#e8544e", "#f2a541", "#ffc95e", "#57c86e", "#63b8e0", "#9a5fd0"];
  maneColours.forEach((colour, i) => {
    ctx.strokeStyle = colour;
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + 66 - i * 3, baseY - 158 + i * 4);
    ctx.quadraticCurveTo(x + 40 - i * 5, baseY - 128, x + 34 - i * 4, baseY - 96 + i * 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 56, baseY - 104 + i * 3);
    ctx.quadraticCurveTo(x - 88, baseY - 84 + i * 4, x - 80 + i * 3, baseY - 48);
    ctx.stroke();
  });
  // Saddle (a difference: its colour) and blanket.
  const saddle = twin ? "#2a9d8f" : "#c8283c";
  fillRoundRect(ctx, x - 30, baseY - 116, 58, 30, 10, "#7a3b8c");
  ctx.fillStyle = "#ffc95e";
  for (let i = 0; i < 5; i++) disc(ctx, x - 20 + i * 12, baseY - 92, 3, "#ffc95e");
  ellipse(ctx, x - 1, baseY - 118, 27, 13, saddle);
  fillRoundRect(ctx, x - 16, baseY - 132, 30, 16, 8, saddle);
  disc(ctx, x - 1, baseY - 126, 5, "#ffc95e");
  // Dapple spots.
  for (const [sx, sy] of [[-38, -102], [-24, -84], [24, -104], [36, -86]]) {
    disc(ctx, x + sx, baseY + sy, 7, "rgba(200,170,140,0.55)");
  }
}

// ------------------------------------------------------------------
// 18. The Rainbow Waterfall — cliffs, a deer and a jumping fish.
// ------------------------------------------------------------------
export function paintWaterfall(ctx, variant) {
  const rand = seededRandom(31415926);
  const twin = variant === "B";

  verticalSky(ctx, [[0, "#3a6ec8"], [0.45, "#63b8e0"], [0.8, "#bfe8f4"], [1, "#e8f8ec"]], 600, 380);
  // Sun with a smile (a difference: its rays vanish in B).
  glow(ctx, 92, 80, 80, "#ffc95e", 0.65);
  if (!twin) {
    ctx.strokeStyle = "rgba(255,180,64,0.9)";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.39;
      ctx.beginPath();
      ctx.moveTo(92 + Math.cos(a) * 44, 80 + Math.sin(a) * 44);
      ctx.lineTo(92 + Math.cos(a) * 60, 80 + Math.sin(a) * 60);
      ctx.stroke();
    }
  }
  disc(ctx, 92, 80, 36, "#ffd94e");
  disc(ctx, 92, 80, 29, "#ffe9a3");
  disc(ctx, 82, 74, 3.6, "#8a5a20");
  disc(ctx, 102, 74, 3.6, "#8a5a20");
  ctx.strokeStyle = "#8a5a20";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(92, 84, 11, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  disc(ctx, 72, 88, 5.4, "rgba(255,150,110,0.65)");
  disc(ctx, 112, 88, 5.4, "rgba(255,150,110,0.65)");
  cloud(ctx, 210, 66, 0.72, "#ffffff", 0.92);
  // A heart-shaped cloud (a difference: gone in B).
  if (!twin) {
    ctx.fillStyle = "rgba(255,240,246,0.95)";
    ctx.beginPath();
    ctx.moveTo(468, 116);
    ctx.bezierCurveTo(420, 82, 438, 52, 456, 62);
    ctx.bezierCurveTo(463, 66, 468, 72, 468, 78);
    ctx.bezierCurveTo(468, 72, 473, 66, 480, 62);
    ctx.bezierCurveTo(498, 52, 516, 82, 468, 116);
    ctx.fill();
  } else {
    cloud(ctx, 468, 84, 0.66, "#ffffff", 0.9);
  }
  cloud(ctx, 548, 150, 0.55, "#ffffff", 0.85);

  // Rainbow arching over the falls (one band is a difference).
  const rainbowBands = ["#e8544e", "#f28c2e", "#ffd94e", "#57c86e", "#63b8e0", "#9a5fd0"];
  rainbowBands.forEach((colour, i) => {
    ctx.save();
    ctx.globalAlpha = 0.82;
    ctx.strokeStyle = twin && i === 3 ? "#ff8ab0" : colour;
    ctx.lineWidth = 17;
    ctx.beginPath();
    ctx.arc(300, 392, 252 - i * 17, Math.PI * 1.06, Math.PI * 1.94);
    ctx.stroke();
    ctx.restore();
  });

  // Cliffs either side.
  const cliff = (points, shade) => {
    polygon(ctx, points, shade);
  };
  cliff([[0, 540], [0, 210], [70, 176], [150, 200], [196, 268], [210, 540]], "#5e7a8c");
  cliff([[0, 540], [0, 210], [70, 176], [96, 300], [88, 540]], "rgba(255,255,255,0.16)");
  cliff([[600, 540], [600, 196], [524, 168], [448, 196], [398, 272], [388, 540]], "#527084");
  cliff([[600, 540], [600, 196], [524, 168], [500, 310], [510, 540]], "rgba(255,255,255,0.14)");
  // Rock strata and moss.
  ctx.strokeStyle = "rgba(40,60,80,0.5)";
  ctx.lineWidth = 4;
  for (const [x1, y1, x2, y2] of [[16, 300, 150, 322], [10, 392, 168, 410], [452, 306, 588, 288],
    [440, 402, 592, 384], [30, 472, 180, 486], [428, 478, 584, 464]]) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  for (let i = 0; i < 26; i++) {
    const left = i % 2 === 0;
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    ellipse(ctx, left ? rand() * 180 : 420 + rand() * 170, 220 + rand() * 280,
      12 + rand() * 16, 6 + rand() * 6, "#57a86e");
  }
  ctx.globalAlpha = 1;

  // The waterfall itself.
  const falls = ctx.createLinearGradient(0, 190, 0, 470);
  falls.addColorStop(0, "#d8f4ff");
  falls.addColorStop(0.6, "#8fd0ea");
  falls.addColorStop(1, "#5eb8d8");
  ctx.fillStyle = falls;
  ctx.beginPath();
  ctx.moveTo(252, 196);
  ctx.quadraticCurveTo(300, 184, 348, 196);
  ctx.lineTo(362, 462);
  ctx.quadraticCurveTo(300, 478, 238, 462);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineCap = "round";
  for (let i = 0; i < 11; i++) {
    const fx = 262 + i * 8 + (rand() - 0.5) * 4;
    ctx.lineWidth = 2.6 + rand() * 2.6;
    ctx.globalAlpha = 0.45 + rand() * 0.5;
    ctx.beginPath();
    ctx.moveTo(fx, 204 + rand() * 30);
    ctx.quadraticCurveTo(fx + (rand() - 0.5) * 10, 330, fx + (rand() - 0.5) * 14, 458);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Rocky lip and the stream above.
  ellipse(ctx, 300, 196, 66, 17, "#6e8a9c");
  ellipse(ctx, 258, 190, 26, 12, "#7a9aac");
  ellipse(ctx, 344, 190, 26, 12, "#7a9aac");
  for (let i = 0; i < 8; i++) {
    ctx.globalAlpha = 0.6 + rand() * 0.4;
    ellipse(ctx, 262 + rand() * 76, 188 + rand() * 10, 9, 3.4, "#ffffff");
  }
  ctx.globalAlpha = 1;
  // Mist where the falls land.
  for (let i = 0; i < 12; i++) {
    ctx.globalAlpha = 0.35 + rand() * 0.4;
    disc(ctx, 244 + rand() * 112, 446 + rand() * 30, 13 + rand() * 15, "#ffffff");
  }
  ctx.globalAlpha = 1;

  // The pool.
  const pool = ctx.createLinearGradient(0, 452, 0, 540);
  pool.addColorStop(0, "#3a9db8");
  pool.addColorStop(1, "#1d6e8c");
  ctx.fillStyle = pool;
  ctx.beginPath();
  ctx.moveTo(120, 540);
  ctx.quadraticCurveTo(140, 462, 300, 456);
  ctx.quadraticCurveTo(460, 462, 480, 540);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 30; i++) {
    ctx.globalAlpha = 0.3 + rand() * 0.55;
    const px = 160 + rand() * 280, py = 472 + rand() * 60;
    strokeLine(ctx, px - 13, py, px + 13, py, "#bfe8ff", 2.4);
  }
  ctx.globalAlpha = 1;
  // A fish leaping from the pool (a difference: gone in B).
  if (!twin) {
    ctx.save();
    ctx.translate(300, 446);
    ctx.rotate(-0.7);
    fishShape(ctx, 0, 0, 1.15, "#f28c2e", { stripe: "#ffffff" });
    ctx.restore();
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = 3;
    for (const [dx, dy] of [[-26, 18], [0, 24], [26, 18], [-13, 28], [14, 28]]) {
      disc(ctx, 300 + dx, 446 + dy, 3.4, "#ffffff");
    }
    ctx.beginPath(); ctx.ellipse(300, 474, 40, 9, 0, 0.1 * Math.PI, 0.95 * Math.PI); ctx.stroke();
  }

  // Grassy banks.
  ctx.fillStyle = "#57a86e";
  ctx.beginPath();
  ctx.moveTo(0, 540); ctx.lineTo(0, 452);
  ctx.quadraticCurveTo(90, 434, 168, 458);
  ctx.quadraticCurveTo(190, 500, 176, 540);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(600, 540); ctx.lineTo(600, 446);
  ctx.quadraticCurveTo(508, 430, 436, 456);
  ctx.quadraticCurveTo(414, 500, 428, 540);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 90; i++) {
    const left = rand() > 0.5;
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    disc(ctx, left ? rand() * 170 : 432 + rand() * 162, 456 + rand() * 78, 2.2,
      ["#ffd94e", "#ff8ab0", "#ffffff", "#c8a8ff"][i % 4]);
  }
  ctx.globalAlpha = 1;

  // Pines on the cliffs; an owl in the right one.
  pineTree(ctx, 66, 252, 120, "#1d5e4e", false);
  pineTree(ctx, 150, 300, 92, "#256e5a", false);
  pineTree(ctx, 534, 246, 126, "#1d5e4e", false);
  pineTree(ctx, 452, 296, 88, "#256e5a", false);
  strokeLine(ctx, 534, 316, 494, 308, "#4a3220", 6);
  paintOwlSmall(ctx, 512, 296, twin);
  // A deer drinking at the left bank (a difference: gone in B).
  if (!twin) paintDeer(ctx, 118, 452);
  // A fox on the right bank (a difference: gone in B).
  if (!twin) paintFox(ctx, 484, 446, 0.92, "#e87a3c", "#63b8e0");
  // Mushrooms by the right bank (a difference: their colour).
  paintMushrooms(ctx, 540, 500, twin ? "#9a5fd0" : "#e8544e");
  paintMushrooms(ctx, 52, 512, "#f28c2e");
  // A turtle on a rock (a difference: its shell spots).
  ellipse(ctx, 422, 502, 40, 15, "#7a94a4");
  ellipse(ctx, 422, 496, 34, 12, "#8aa6b4");
  paintTurtle(ctx, 422, 486, twin);
  // A butterfly over the falls (a difference: its colour).
  paintButterfly(ctx, 212, 296, twin ? "#f28c2e" : "#63b8e0");
  paintButterfly(ctx, 404, 240, "#ff8ab0");
  // Flower cluster, front left (a difference: its colour).
  paintFlowerCluster(ctx, 78, 506, twin ? "#63b8e0" : "#ff5ea8", rand);
  paintFlowerCluster(ctx, 330, 522, "#ffd94e", rand);

  // A little wooden bridge before the falls, flag at its crest
  // (a difference: the flag's colour).
  const deckY = (t) => 404 - Math.sin(t * Math.PI) * 40;
  ctx.fillStyle = "#8a6238";
  ctx.beginPath();
  ctx.moveTo(196, 412);
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    ctx.lineTo(196 + t * 208, deckY(t));
  }
  ctx.lineTo(404, 428);
  ctx.quadraticCurveTo(300, 396, 196, 428);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#a8743c";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const px = 196 + t * 208, py = deckY(t) - 28;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    const px = 196 + t * 208;
    strokeLine(ctx, px, deckY(t), px, deckY(t) - 28, "#a8743c", 5.4);
  }
  strokeLine(ctx, 300, deckY(0.5) - 28, 300, deckY(0.5) - 74, "#6e4a2c", 4.4);
  polygon(ctx, [[300, deckY(0.5) - 74], [336, deckY(0.5) - 64], [300, deckY(0.5) - 53]],
    twin ? "#57c86e" : "#e8544e");
  finishPainting(ctx, rand, "rgba(16,52,72,0.2)");
}

function paintOwlSmall(ctx, x, y, asleep) {
  ellipse(ctx, x, y + 13, 15, 18, "#8a6238");
  ellipse(ctx, x, y + 18, 9.6, 12, "#f2e3c8");
  disc(ctx, x - 7, y - 3, 8, "#f2e3c8");
  disc(ctx, x + 7, y - 3, 8, "#f2e3c8");
  polygon(ctx, [[x - 13, y - 10], [x - 5, y - 12], [x - 12, y - 21]], "#8a6238");
  polygon(ctx, [[x + 13, y - 10], [x + 5, y - 12], [x + 12, y - 21]], "#8a6238");
  if (asleep) {
    ctx.strokeStyle = "#2b2140";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(x - 7, y - 5, 4.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 7, y - 5, 4.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = "#2a6e9e";
    ctx.font = "bold italic 14px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("z", x + 16, y - 14);
  } else {
    disc(ctx, x - 7, y - 3, 4, "#2b2140");
    disc(ctx, x + 7, y - 3, 4, "#2b2140");
    disc(ctx, x - 5.8, y - 4.4, 1.4, "#ffffff");
    disc(ctx, x + 8.2, y - 4.4, 1.4, "#ffffff");
  }
  polygon(ctx, [[x - 3.4, y + 2], [x + 3.4, y + 2], [x, y + 7.4]], "#f2a541");
  ellipse(ctx, x - 14, y + 12, 6, 13, "#6e4a2c", 0.35);
  ellipse(ctx, x + 14, y + 12, 6, 13, "#6e4a2c", -0.35);
}

function paintDeer(ctx, x, baseY) {
  ctx.save();
  ctx.translate(x, baseY);
  ellipse(ctx, 0, 4, 52, 8, "rgba(20,60,40,0.4)");
  ctx.strokeStyle = "#a8743c";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  for (const [lx, bend] of [[-30, -4], [-20, 5], [24, -4], [34, 6]]) {
    ctx.beginPath();
    ctx.moveTo(lx, -44);
    ctx.quadraticCurveTo(lx + bend, -22, lx + bend * 0.6, 0);
    ctx.stroke();
  }
  ellipse(ctx, 0, -56, 44, 24, "#c98a5e");
  ellipse(ctx, 4, -46, 32, 15, "#e8c9a0");
  for (const [sx, sy] of [[-24, -66], [-8, -72], [10, -68], [-16, -54], [22, -58]]) {
    disc(ctx, sx, sy, 4.6, "#fff3e0");
  }
  // Neck bent down to drink.
  ctx.strokeStyle = "#c98a5e";
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(38, -66);
  ctx.quadraticCurveTo(62, -52, 66, -24);
  ctx.stroke();
  ellipse(ctx, 68, -18, 16, 10, "#c98a5e", 0.7);
  ellipse(ctx, 78, -10, 9, 6.4, "#e8c9a0", 0.7);
  disc(ctx, 85, -7, 3.4, "#4a2c16");
  disc(ctx, 64, -24, 3, "#241a42");
  ellipse(ctx, 56, -34, 10, 5, "#c98a5e", -0.7);
  ellipse(ctx, 56, -34, 6, 2.8, "#ffb8c9", -0.7);
  // Little antlers.
  ctx.strokeStyle = "#8a6238";
  ctx.lineWidth = 4;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(58 + side * 6, -30);
    ctx.quadraticCurveTo(52 + side * 10, -48, 44 + side * 12, -58);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(54 + side * 8, -42);
    ctx.lineTo(62 + side * 12, -52);
    ctx.stroke();
  }
  // Tail.
  ellipse(ctx, -44, -62, 9, 13, "#c98a5e", 0.5);
  ellipse(ctx, -48, -52, 6, 8, "#fff3e0", 0.5);
  ctx.restore();
}

function paintMushrooms(ctx, x, baseY, cap) {
  const mushroom = (mx, s, colour) => {
    ctx.save();
    ctx.translate(mx, baseY);
    ctx.scale(s, s);
    fillRoundRect(ctx, -6, -26, 12, 27, 6, "#fff3e0");
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(0, -24, 21, Math.PI, 0);
    ctx.quadraticCurveTo(0, -14, -21, -24);
    ctx.closePath();
    ctx.fill();
    for (const [sx, sy, sr] of [[-10, -34, 4], [6, -40, 4.6], [13, -29, 3.4], [-2, -29, 3]]) {
      disc(ctx, sx, sy, sr, "#ffffff");
    }
    ctx.restore();
  };
  mushroom(x, 1.05, cap);
  mushroom(x - 30, 0.7, cap);
  mushroom(x + 28, 0.58, cap);
  ctx.strokeStyle = "#2c7d52";
  ctx.lineWidth = 3.6;
  ctx.lineCap = "round";
  for (const gx of [-44, -14, 16, 42]) {
    ctx.beginPath();
    ctx.moveTo(x + gx, baseY + 2);
    ctx.quadraticCurveTo(x + gx + 3, baseY - 12, x + gx + 8, baseY - 18);
    ctx.stroke();
  }
}

function paintTurtle(ctx, x, y, twin) {
  ctx.save();
  ctx.translate(x, y);
  ellipse(ctx, -26, 8, 12, 6, "#57a86e", 0.5);
  ellipse(ctx, 26, 8, 12, 6, "#57a86e", -0.5);
  ctx.fillStyle = "#2c9d5e";
  ctx.beginPath();
  ctx.arc(0, 8, 30, Math.PI, 0);
  ctx.quadraticCurveTo(0, 16, -30, 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(20,90,50,0.7)";
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(0, 8, 21, Math.PI, 0); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 8, 12, Math.PI, 0); ctx.stroke();
  // Shell spots (a difference: gone in B).
  if (!twin) {
    for (const [sx, sy] of [[-16, -8], [0, -15], [16, -8], [-8, 0], [9, 0]]) {
      disc(ctx, sx, sy, 4.6, "#ffd94e");
    }
  }
  disc(ctx, 36, 0, 10, "#57a86e");
  disc(ctx, 39, -3, 2.4, "#241a42");
  disc(ctx, 40, -4, 1, "#ffffff");
  disc(ctx, 42, 3, 3, "rgba(255,150,150,0.6)");
  ctx.strokeStyle = "rgba(30,90,50,0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(40, 3, 4.4, 0.1 * Math.PI, 0.7 * Math.PI); ctx.stroke();
  ctx.restore();
}

function paintButterfly(ctx, x, y, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.24);
  for (const side of [-1, 1]) {
    ellipse(ctx, side * 15, -9, 16, 10, colour, side * -0.6);
    ellipse(ctx, side * 13, 9, 12, 8, hexWithAlpha(colour, 0.8), side * 0.6);
    disc(ctx, side * 18, -11, 4.4, "#ffffff");
    disc(ctx, side * 14, 9, 3.2, "#ffffff");
  }
  ellipse(ctx, 0, 0, 4.6, 15, "#2b2140");
  disc(ctx, 0, -16, 5.4, "#2b2140");
  ctx.strokeStyle = "#2b2140";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-2, -20); ctx.quadraticCurveTo(-12, -30, -17, -28); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2, -20); ctx.quadraticCurveTo(12, -30, 17, -28); ctx.stroke();
  disc(ctx, -18, -28, 3, colour);
  disc(ctx, 18, -28, 3, colour);
  ctx.restore();
}

function paintFlowerCluster(ctx, x, baseY, colour, rand) {
  ctx.strokeStyle = "#2c7d52";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  const heads = [[-30, -30], [-8, -44], [16, -36], [34, -24], [2, -22]];
  for (const [hx, hy] of heads) {
    ctx.beginPath();
    ctx.moveTo(x + hx * 0.4, baseY);
    ctx.quadraticCurveTo(x + hx * 0.8, baseY + hy * 0.6, x + hx, baseY + hy);
    ctx.stroke();
    ellipse(ctx, x + hx * 0.6 - 8, baseY + hy * 0.55, 9, 4.4, "#57a86e", -0.6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ellipse(ctx, x + hx + Math.cos(a) * 8.4, baseY + hy + Math.sin(a) * 8.4,
        6.4, 4.2, colour, a);
    }
    disc(ctx, x + hx, baseY + hy, 5, "#ffd94e");
  }
  for (let i = 0; i < 10; i++) {
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    disc(ctx, x - 44 + rand() * 88, baseY - 6 + rand() * 10, 2.2, colour);
  }
  ctx.globalAlpha = 1;
}
