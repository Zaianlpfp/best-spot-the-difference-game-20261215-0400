// paint-atlas-d.js — scenes 22–24 of the 24-scene edition:
// The Beehive Meadow, The Wizard's Tower and Safari Savanna.
// Twelve hidden differences in each.

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, sparkle, starField, cloud, crescentMoon, gull,
  windowPane, sittingCat, starShape, finishPainting, hexWithAlpha,
} from "./paint-kit.js";

// ------------------------------------------------------------------
// 22. The Beehive Meadow — honey, bees and a very patient bear.
// ------------------------------------------------------------------
export function paintBeehive(ctx, variant) {
  const rand = seededRandom(112358);
  const twin = variant === "B";

  verticalSky(ctx, [[0, "#63b8e0"], [0.5, "#9fd8f0"], [0.85, "#d8f4e0"], [1, "#f2f8d8"]], 600, 420);
  // Sun with rays, top right.
  glow(ctx, 540, 66, 76, "#ffc95e", 0.7);
  ctx.strokeStyle = "rgba(255,180,64,0.9)";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.39;
    ctx.beginPath();
    ctx.moveTo(540 + Math.cos(a) * 42, 66 + Math.sin(a) * 42);
    ctx.lineTo(540 + Math.cos(a) * 58, 66 + Math.sin(a) * 58);
    ctx.stroke();
  }
  disc(ctx, 540, 66, 34, "#ffd94e");
  disc(ctx, 540, 66, 27, "#ffe9a3");
  disc(ctx, 531, 60, 3.4, "#8a5a20");
  disc(ctx, 549, 60, 3.4, "#8a5a20");
  ctx.strokeStyle = "#8a5a20";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(540, 69, 10, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  disc(ctx, 522, 73, 5, "rgba(255,150,110,0.65)");
  disc(ctx, 558, 73, 5, "rgba(255,150,110,0.65)");
  // A heart-shaped cloud (a difference: gone in B).
  if (!twin) {
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.beginPath();
    ctx.moveTo(112, 112);
    ctx.bezierCurveTo(64, 78, 82, 46, 100, 56);
    ctx.bezierCurveTo(107, 60, 112, 66, 112, 72);
    ctx.bezierCurveTo(112, 66, 117, 60, 124, 56);
    ctx.bezierCurveTo(142, 46, 160, 78, 112, 112);
    ctx.fill();
  } else {
    cloud(ctx, 112, 80, 0.72, "#ffffff", 0.92);
  }
  cloud(ctx, 268, 62, 0.66, "#ffffff", 0.9);
  cloud(ctx, 420, 116, 0.52, "#ffffff", 0.85);
  // A kite over the meadow (a difference: gone in B).
  if (!twin) paintKite(ctx, 472, 92);
  gull(ctx, 196, 130, 10, "#3d5a7d", 0.5);
  gull(ctx, 356, 96, 8, "#3d5a7d", 0.45);

  // Rolling meadow.
  ctx.fillStyle = "#7ac86e";
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.quadraticCurveTo(180, 384, 360, 408);
  ctx.quadraticCurveTo(490, 424, 600, 402);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#57a86e";
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(220, 438, 420, 462);
  ctx.quadraticCurveTo(530, 474, 600, 460);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  // A winding path to the tree.
  ctx.strokeStyle = "rgba(240,220,180,0.9)";
  ctx.lineWidth = 26;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(300, 540);
  ctx.quadraticCurveTo(282, 496, 302, 462);
  ctx.stroke();
  ctx.strokeStyle = "rgba(210,185,145,0.9)";
  ctx.lineWidth = 4;
  ctx.setLineDash([2, 16]);
  ctx.beginPath();
  ctx.moveTo(300, 540);
  ctx.quadraticCurveTo(282, 496, 302, 462);
  ctx.stroke();
  ctx.setLineDash([]);
  // Wildflowers everywhere.
  const petalColours = ["#ff8ab0", "#ffd94e", "#ffffff", "#c8a8ff", "#ff8a5e"];
  for (let i = 0; i < 130; i++) {
    const fx = rand() * 600, fy = 428 + rand() * 106;
    ctx.globalAlpha = 0.55 + rand() * 0.45;
    disc(ctx, fx, fy, 3 + rand() * 2.4, petalColours[i % petalColours.length]);
    disc(ctx, fx, fy, 1.4, "#fff3cf");
  }
  ctx.globalAlpha = 1;
  // Picket fence segments.
  paintFence(ctx, 8, 452, 5);
  paintFence(ctx, 452, 446, 5);

  paintGreatTree(ctx, twin, rand);
  paintHive(ctx, twin);
  // Bees looping around the hive (one is a difference: gone in B).
  paintBee(ctx, 268, 196, 1);
  paintBee(ctx, 398, 176, 0.9);
  paintBee(ctx, 420, 262, 1.05);
  paintBee(ctx, 252, 282, 0.85);
  if (!twin) paintBee(ctx, 212, 156, 1.1);
  ctx.strokeStyle = "rgba(90,70,40,0.45)";
  ctx.lineWidth = 2.2;
  ctx.setLineDash([3, 7]);
  ctx.beginPath();
  ctx.moveTo(212, 166);
  ctx.quadraticCurveTo(280, 130, 340, 168);
  ctx.quadraticCurveTo(410, 200, 420, 252);
  ctx.stroke();
  ctx.setLineDash([]);

  paintBear(ctx, twin);
  // A rabbit in the flowers (a difference: gone in B).
  if (!twin) paintRabbit(ctx, 502, 468);
  // Birdhouse on a post (a difference: its roof).
  paintBirdhouse(ctx, twin);
  // A butterfly (a difference: its colour).
  paintButterflyBig(ctx, 472, 216, twin ? "#f28c2e" : "#9a5fd0");
  paintButterflyBig(ctx, 150, 268, "#63b8e0");
  // Flower cluster by the path (a difference: its colour).
  paintFlowerPatch(ctx, 300, 522, twin ? "#63b8e0" : "#ff5ea8", rand);
  paintFlowerPatch(ctx, 96, 530, "#ffd94e", rand);
  // A watering can (a difference: its colour).
  paintWateringCan(ctx, 412, 512, twin ? "#e8544e" : "#2a9d8f");
  // The meadow cat among the flowers (a difference: gone in B).
  if (!twin) sittingCat(ctx, 72, 492, 0.92, "#e89a4e", true);
  finishPainting(ctx, rand, "rgba(40,80,40,0.16)");
}

function paintKite(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.18);
  polygon(ctx, [[0, -34], [25, 0], [0, 40], [-25, 0]], "#ffc95e");
  polygon(ctx, [[0, -34], [25, 0], [0, 0]], "#e8544e");
  polygon(ctx, [[0, 40], [-25, 0], [0, 0]], "#e8544e");
  strokeLine(ctx, 0, -34, 0, 40, "rgba(90,58,28,0.55)", 2);
  strokeLine(ctx, -25, 0, 25, 0, "rgba(90,58,28,0.55)", 2);
  ctx.restore();
  ctx.strokeStyle = "rgba(90,70,40,0.75)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 40);
  ctx.quadraticCurveTo(x - 18, y + 84, x + 10, y + 126);
  ctx.stroke();
  const bowColours = ["#ff8ab0", "#7ae0c8", "#63b8e0", "#ff8a5e"];
  for (let i = 0; i < 4; i++) {
    const t = (i + 1) / 5;
    const bx = x + 4 + Math.sin(t * 5.4) * 14;
    const by = y + 40 + t * 86;
    polygon(ctx, [[bx, by], [bx - 10, by - 5.4], [bx - 10, by + 5.4]], bowColours[i]);
    polygon(ctx, [[bx, by], [bx + 10, by - 5.4], [bx + 10, by + 5.4]], bowColours[i]);
  }
}

function paintFence(ctx, x, baseY, pickets) {
  for (let i = 0; i < pickets; i++) {
    const px = x + i * 30;
    ctx.fillStyle = "#f2e8d8";
    polygon(ctx, [[px, baseY], [px, baseY - 44], [px + 8, baseY - 54], [px + 16, baseY - 44],
      [px + 16, baseY]], "#f2e8d8");
    ctx.fillStyle = "rgba(180,150,110,0.5)";
    ctx.fillRect(px + 11, baseY - 44, 5, 44);
  }
  ctx.fillStyle = "#e8dcc8";
  ctx.fillRect(x - 4, baseY - 36, pickets * 30, 8);
  ctx.fillRect(x - 4, baseY - 16, pickets * 30, 8);
}

function paintGreatTree(ctx, twin, rand) {
  const x = 300, baseY = 472;
  ellipse(ctx, x, baseY + 8, 110, 14, "rgba(40,90,50,0.4)");
  // Trunk with a hollow.
  ctx.fillStyle = "#7a5230";
  ctx.beginPath();
  ctx.moveTo(x - 34, baseY);
  ctx.quadraticCurveTo(x - 24, baseY - 120, x - 14, baseY - 196);
  ctx.lineTo(x + 16, baseY - 196);
  ctx.quadraticCurveTo(x + 26, baseY - 120, x + 36, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,230,190,0.25)";
  ctx.beginPath();
  ctx.moveTo(x - 34, baseY);
  ctx.quadraticCurveTo(x - 24, baseY - 120, x - 14, baseY - 196);
  ctx.lineTo(x - 2, baseY - 196);
  ctx.quadraticCurveTo(x - 10, baseY - 110, x - 14, baseY);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, x + 2, baseY - 74, 17, 24, "#4a2c16");
  ellipse(ctx, x + 2, baseY - 74, 12, 18, "#2c1a0c");
  disc(ctx, x - 2, baseY - 80, 3.4, "#ffd94e");
  disc(ctx, x + 7, baseY - 80, 3.4, "#ffd94e");
  // Roots.
  ctx.strokeStyle = "#7a5230";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  for (const [ex, ey] of [[-66, 4], [-40, 10], [44, 10], [70, 2]]) {
    ctx.beginPath();
    ctx.moveTo(x + ex * 0.3, baseY - 26);
    ctx.quadraticCurveTo(x + ex * 0.7, baseY - 6, x + ex, baseY + ey);
    ctx.stroke();
  }
  // Branches.
  ctx.lineWidth = 15;
  for (const [ex, ey] of [[-118, -252], [112, -262], [-64, -296], [70, -306], [0, -322]]) {
    ctx.beginPath();
    ctx.moveTo(x, baseY - 182);
    ctx.quadraticCurveTo(x + ex * 0.5, baseY - 232, x + ex, baseY + ey);
    ctx.stroke();
  }
  // Canopy of layered green clouds with apples.
  const blobs = [
    [-122, -272, 58], [116, -282, 60], [-66, -318, 64], [74, -328, 62],
    [0, -352, 70], [-148, -226, 44], [152, -234, 46], [0, -282, 72],
  ];
  for (const [bx, by, br] of blobs) {
    disc(ctx, x + bx, baseY + by, br, "#2c7d52");
    disc(ctx, x + bx - br * 0.3, baseY + by - br * 0.32, br * 0.66, "#57a86e");
    disc(ctx, x + bx + br * 0.34, baseY + by + br * 0.22, br * 0.5, "#1d6e44");
  }
  for (let i = 0; i < 90; i++) {
    const bx = (rand() - 0.5) * 330, by = -372 + rand() * 180;
    ctx.globalAlpha = 0.45 + rand() * 0.55;
    disc(ctx, x + bx, baseY + by, 3 + rand() * 3.4,
      rand() > 0.72 ? "#e8544e" : rand() > 0.5 ? "#8ad87a" : "#3d9d63");
  }
  ctx.globalAlpha = 1;
  // A swing hanging from the left branch.
  strokeLine(ctx, x - 112, baseY - 246, x - 124, baseY - 108, "#8a6238", 3.6);
  strokeLine(ctx, x - 84, baseY - 252, x - 88, baseY - 108, "#8a6238", 3.6);
  fillRoundRect(ctx, x - 136, baseY - 110, 60, 11, 5, "#a8743c");
  // A tiny bird on the swing.
  ellipse(ctx, x - 106, baseY - 124, 13, 10, "#63b8e0");
  disc(ctx, x - 94, baseY - 132, 8, "#63b8e0");
  polygon(ctx, [[x - 87, baseY - 134], [x - 76, baseY - 130], [x - 87, baseY - 127]], "#f2a541");
  disc(ctx, x - 92, baseY - 134, 2, "#241a42");
  ellipse(ctx, x - 110, baseY - 122, 9, 6, "#2a6e9e", -0.4);
  polygon(ctx, [[x - 118, baseY - 120], [x - 134, baseY - 128], [x - 130, baseY - 112]], "#2a6e9e");
}

function paintHive(ctx, twin) {
  const x = 348, topY = 196;
  strokeLine(ctx, x, topY - 34, x, topY, "#6e4a2c", 5);
  ellipse(ctx, x, topY + 86, 46, 10, "rgba(40,90,50,0.35)");
  // Stacked golden rings; the middle band is a difference.
  const rings = [
    { y: 8, w: 30, colour: "#f2b25c" },
    { y: 26, w: 44, colour: "#f7c46e" },
    { y: 46, w: 52, colour: twin ? "#ff8ab0" : "#f2a541" },
    { y: 66, w: 46, colour: "#f7c46e" },
    { y: 84, w: 34, colour: "#f2b25c" },
  ];
  for (const ring of rings) {
    ellipse(ctx, x, topY + ring.y, ring.w, 15, ring.colour);
    ellipse(ctx, x - ring.w * 0.32, topY + ring.y - 5, ring.w * 0.42, 7,
      "rgba(255,255,255,0.45)");
  }
  // Entrance hole with a bee coming home.
  ellipse(ctx, x, topY + 72, 11, 8, "#7a4a20");
  paintBee(ctx, x + 22, topY + 66, 0.8);
  // Honey dripping from the hive.
  ctx.fillStyle = "#ffb340";
  ctx.beginPath();
  ctx.moveTo(x - 18, topY + 92);
  ctx.quadraticCurveTo(x - 16, topY + 122, x - 10, topY + 128);
  ctx.quadraticCurveTo(x - 4, topY + 122, x - 5, topY + 92);
  ctx.closePath();
  ctx.fill();
  disc(ctx, x - 10, topY + 140, 5.4, "#ffb340");
  sparkle(ctx, x + 40, topY + 20, 7, "#fff3cf");
}

function paintBee(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.rotate(-0.24);
  ellipse(ctx, -4, -13, 13, 7, "rgba(230,245,255,0.85)", -0.6);
  ellipse(ctx, 8, -14, 12, 6.4, "rgba(230,245,255,0.7)", 0.5);
  ellipse(ctx, 0, 0, 17, 12.6, "#ffd94e");
  ctx.save();
  ctx.beginPath(); ctx.ellipse(0, 0, 17, 12.6, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = "#2b2140";
  ctx.fillRect(-11, -14, 7, 28);
  ctx.fillRect(1, -14, 7, 28);
  ctx.restore();
  polygon(ctx, [[-16, 0], [-26, -4], [-26, 5]], "#2b2140");
  disc(ctx, 13, -3, 3.4, "#241a42");
  disc(ctx, 14.2, -4.2, 1.3, "#ffffff");
  disc(ctx, 15, 3, 3.6, "rgba(255,150,110,0.7)");
  ctx.strokeStyle = "#2b2140";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(10, -11); ctx.quadraticCurveTo(14, -19, 19, -19); ctx.stroke();
  disc(ctx, 20, -19, 2.6, "#2b2140");
  ctx.restore();
}

function paintBear(ctx, twin) {
  const x = 122, baseY = 500;
  ellipse(ctx, x, baseY + 6, 66, 11, "rgba(40,90,50,0.45)");
  // Sitting body.
  ellipse(ctx, x, baseY - 44, 46, 48, "#a8743c");
  ellipse(ctx, x, baseY - 34, 30, 34, "#e8c9a0");
  ellipse(ctx, x - 44, baseY - 8, 20, 13, "#a8743c", 0.4);
  ellipse(ctx, x + 44, baseY - 8, 20, 13, "#a8743c", -0.4);
  disc(ctx, x - 50, baseY - 12, 7, "#e8c9a0");
  disc(ctx, x + 50, baseY - 12, 7, "#e8c9a0");
  // Arms, one holding a honey dipper.
  ctx.strokeStyle = "#a8743c";
  ctx.lineWidth = 19;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 38, baseY - 72); ctx.quadraticCurveTo(x - 58, baseY - 44, x - 48, baseY - 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 38, baseY - 72); ctx.quadraticCurveTo(x + 62, baseY - 58, x + 66, baseY - 84); ctx.stroke();
  strokeLine(ctx, x + 66, baseY - 84, x + 82, baseY - 116, "#c98a5e", 6);
  for (let i = 0; i < 3; i++) {
    ellipse(ctx, x + 84, baseY - 120 - i * 8, 11 - i * 2.4, 5.4, "#ffb340");
  }
  ctx.fillStyle = "#ffb340";
  ctx.beginPath();
  ctx.moveTo(x + 80, baseY - 104);
  ctx.quadraticCurveTo(x + 82, baseY - 84, x + 86, baseY - 80);
  ctx.quadraticCurveTo(x + 90, baseY - 84, x + 90, baseY - 104);
  ctx.closePath();
  ctx.fill();
  // Head.
  disc(ctx, x - 30, baseY - 128, 15, "#a8743c");
  disc(ctx, x + 30, baseY - 128, 15, "#a8743c");
  disc(ctx, x - 30, baseY - 128, 8, "#e8c9a0");
  disc(ctx, x + 30, baseY - 128, 8, "#e8c9a0");
  disc(ctx, x, baseY - 106, 37, "#b57f45");
  ellipse(ctx, x, baseY - 92, 19, 14, "#e8c9a0");
  ellipse(ctx, x, baseY - 99, 8, 6, "#4a2c16");
  ctx.strokeStyle = "#4a2c16";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, baseY - 90, 9, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  disc(ctx, x - 14, baseY - 114, 4.4, "#241a42");
  disc(ctx, x + 14, baseY - 114, 4.4, "#241a42");
  disc(ctx, x - 12.4, baseY - 115.8, 1.6, "#ffffff");
  disc(ctx, x + 15.6, baseY - 115.8, 1.6, "#ffffff");
  disc(ctx, x - 24, baseY - 100, 6.4, "rgba(255,150,150,0.55)");
  disc(ctx, x + 24, baseY - 100, 6.4, "rgba(255,150,150,0.55)");
  // Honey on his nose.
  disc(ctx, x + 6, baseY - 104, 4.6, "#ffb340");
  // Scarf (a difference: its colour).
  const scarf = twin ? "#63b8e0" : "#e8544e";
  fillRoundRect(ctx, x - 26, baseY - 78, 52, 14, 7, scarf);
  polygon(ctx, [[x + 14, baseY - 66], [x + 28, baseY - 66], [x + 25, baseY - 34], [x + 13, baseY - 38]], scarf);
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  for (let i = 0; i < 4; i++) disc(ctx, x - 18 + i * 12, baseY - 71, 2.8, "#ffffff");
  // The honey pot beside him (a difference: its label).
  const px = 196, py = 512;
  ellipse(ctx, px, py + 4, 34, 7, "rgba(40,90,50,0.45)");
  ctx.fillStyle = "#c96a3c";
  ctx.beginPath();
  ctx.moveTo(px - 20, py - 44);
  ctx.quadraticCurveTo(px - 34, py - 20, px - 24, py);
  ctx.lineTo(px + 24, py);
  ctx.quadraticCurveTo(px + 34, py - 20, px + 20, py - 44);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, px, py - 44, 21, 7.4, "#ffb340");
  ellipse(ctx, px - 5, py - 46, 12, 4.4, "#ffd94e");
  ctx.fillStyle = "#ffb340";
  ctx.beginPath();
  ctx.moveTo(px + 14, py - 42);
  ctx.quadraticCurveTo(px + 17, py - 24, px + 20, py - 20);
  ctx.quadraticCurveTo(px + 23, py - 24, px + 22, py - 42);
  ctx.closePath();
  ctx.fill();
  const label = twin ? "#2a9d8f" : "#fff3cf";
  fillRoundRect(ctx, px - 17, py - 34, 34, 22, 6, label);
  ctx.fillStyle = twin ? "#ffffff" : "#a84a3c";
  ctx.font = "bold 11px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("HONEY", px, py - 19);
}

function paintRabbit(ctx, x, baseY) {
  ellipse(ctx, x, baseY + 4, 40, 8, "rgba(40,90,50,0.45)");
  ellipse(ctx, x - 12, baseY - 74, 9, 30, "#f4f0e8", -0.24);
  ellipse(ctx, x + 10, baseY - 78, 9, 32, "#f4f0e8", 0.16);
  ellipse(ctx, x - 12, baseY - 74, 4.4, 20, "#ffb8c9", -0.24);
  ellipse(ctx, x + 10, baseY - 78, 4.4, 22, "#ffb8c9", 0.16);
  ellipse(ctx, x, baseY - 26, 30, 28, "#f4f0e8");
  ellipse(ctx, x + 4, baseY - 18, 19, 18, "#ffffff");
  disc(ctx, x + 6, baseY - 56, 21, "#f4f0e8");
  disc(ctx, x + 13, baseY - 60, 3.4, "#241a42");
  disc(ctx, x + 14.4, baseY - 61.6, 1.3, "#ffffff");
  disc(ctx, x + 24, baseY - 52, 3.6, "#ff8ab0");
  disc(ctx, x + 18, baseY - 46, 5, "rgba(255,150,170,0.6)");
  ctx.strokeStyle = "rgba(160,90,110,0.8)";
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(x + 20, baseY - 48, 5.4, 0.1 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  fillRoundRect(ctx, x + 14, baseY - 46, 8, 10, 3, "#ffffff");
  ellipse(ctx, x - 24, baseY - 6, 17, 8, "#f4f0e8", 0.3);
  ellipse(ctx, x + 26, baseY - 6, 17, 8, "#f4f0e8", -0.3);
  disc(ctx, x - 30, baseY - 26, 11, "#ffffff");
  // A carrot for later.
  ctx.save();
  ctx.translate(x + 44, baseY - 16);
  ctx.rotate(0.9);
  polygon(ctx, [[-7, 0], [7, 0], [0, 34]], "#f28c2e");
  strokeLine(ctx, -3, 10, 4, 10, "rgba(160,80,30,0.7)", 2.6);
  strokeLine(ctx, -2, 19, 3, 19, "rgba(160,80,30,0.7)", 2.6);
  ctx.strokeStyle = "#2c9d5e";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (const bend of [-9, 0, 9]) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(bend, -12, bend * 1.5, -20);
    ctx.stroke();
  }
  ctx.restore();
}

function paintBirdhouse(ctx, twin) {
  const x = 522, baseY = 446;
  strokeLine(ctx, x, baseY, x, 330, "#8a6238", 9);
  ellipse(ctx, x, baseY + 4, 30, 7, "rgba(40,90,50,0.45)");
  fillRoundRect(ctx, x - 34, 268, 68, 66, 10, "#f2a541");
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.fillRect(x - 34, 268, 20, 66);
  // Roof (a difference: its colour).
  const roof = twin ? "#2a9d8f" : "#c8283c";
  polygon(ctx, [[x - 44, 272], [x + 44, 272], [x, 224]], roof);
  polygon(ctx, [[x - 44, 272], [x, 224], [x - 12, 272]], "rgba(255,255,255,0.3)");
  disc(ctx, x, 220, 6, "#ffc95e");
  // Round door with a tenant.
  disc(ctx, x, 296, 17, "#5e3a20");
  disc(ctx, x, 296, 13.4, "#2c1a0c");
  ellipse(ctx, x, 302, 10, 8.6, "#63b8e0");
  disc(ctx, x + 5, 292, 7.6, "#63b8e0");
  polygon(ctx, [[x + 12, 290], [x + 22, 293], [x + 12, 297]], "#f2a541");
  disc(ctx, x + 7, 290, 2, "#241a42");
  strokeLine(ctx, x - 14, 322, x + 14, 322, "#8a6238", 5);
  // Heart window below.
  ctx.fillStyle = "#ff8ab0";
  ctx.beginPath();
  ctx.moveTo(x, 330);
  ctx.bezierCurveTo(x - 13, 318, x - 7, 308, x - 2, 312);
  ctx.bezierCurveTo(x, 314, x, 316, x, 318);
  ctx.bezierCurveTo(x, 316, x, 314, x + 2, 312);
  ctx.bezierCurveTo(x + 7, 308, x + 13, 318, x, 330);
  ctx.fill();
}

function paintButterflyBig(ctx, x, y, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.2);
  for (const side of [-1, 1]) {
    ellipse(ctx, side * 19, -11, 20, 12.6, colour, side * -0.6);
    ellipse(ctx, side * 16, 11, 15, 10, hexWithAlpha(colour, 0.82), side * 0.6);
    disc(ctx, side * 23, -14, 5.4, "#ffffff");
    disc(ctx, side * 17, 11, 4, "#ffffff");
    disc(ctx, side * 12, -6, 3.2, "rgba(255,255,255,0.8)");
  }
  ellipse(ctx, 0, 0, 5.4, 18, "#2b2140");
  disc(ctx, 0, -19, 6.4, "#2b2140");
  ctx.strokeStyle = "#2b2140";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-2, -24); ctx.quadraticCurveTo(-14, -36, -20, -33); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2, -24); ctx.quadraticCurveTo(14, -36, 20, -33); ctx.stroke();
  disc(ctx, -21, -33, 3.6, colour);
  disc(ctx, 21, -33, 3.6, colour);
  ctx.restore();
}

function paintFlowerPatch(ctx, x, baseY, colour, rand) {
  ctx.strokeStyle = "#2c7d52";
  ctx.lineWidth = 4.4;
  ctx.lineCap = "round";
  const heads = [[-36, -30], [-12, -46], [14, -38], [36, -24], [0, -20]];
  for (const [hx, hy] of heads) {
    ctx.beginPath();
    ctx.moveTo(x + hx * 0.4, baseY);
    ctx.quadraticCurveTo(x + hx * 0.8, baseY + hy * 0.6, x + hx, baseY + hy);
    ctx.stroke();
    ellipse(ctx, x + hx * 0.6 - 9, baseY + hy * 0.55, 10, 4.8, "#57a86e", -0.6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ellipse(ctx, x + hx + Math.cos(a) * 9, baseY + hy + Math.sin(a) * 9, 7, 4.6, colour, a);
    }
    disc(ctx, x + hx, baseY + hy, 5.4, "#ffd94e");
  }
  for (let i = 0; i < 10; i++) {
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    disc(ctx, x - 50 + rand() * 100, baseY - 6 + rand() * 10, 2.4, colour);
  }
  ctx.globalAlpha = 1;
}

function paintWateringCan(ctx, x, baseY, colour) {
  ellipse(ctx, x, baseY + 4, 44, 8, "rgba(40,90,50,0.45)");
  fillRoundRect(ctx, x - 30, baseY - 46, 60, 46, 12, colour);
  fillRoundRect(ctx, x - 30, baseY - 46, 60, 14, 7, "rgba(255,255,255,0.32)");
  ellipse(ctx, x, baseY - 46, 22, 7, hexWithAlpha(colour, 0.85));
  ellipse(ctx, x, baseY - 47, 16, 5, "#bfe8ff");
  // Spout with a rose head.
  ctx.strokeStyle = colour;
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 26, baseY - 30);
  ctx.quadraticCurveTo(x - 52, baseY - 44, x - 60, baseY - 66);
  ctx.stroke();
  ellipse(ctx, x - 62, baseY - 70, 13, 8, colour, -0.7);
  // Handle.
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + 28, baseY - 40);
  ctx.quadraticCurveTo(x + 56, baseY - 34, x + 50, baseY - 8);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 18, baseY - 50);
  ctx.quadraticCurveTo(x, baseY - 74, x + 20, baseY - 50);
  ctx.stroke();
  // Water drops sprinkling out.
  ctx.fillStyle = "#63b8e0";
  for (const [dx, dy] of [[-76, -58], [-84, -44], [-72, -38], [-90, -28], [-66, -22]]) {
    ellipse(ctx, x + dx, baseY + dy, 3.4, 5.4, "#63b8e0", 0.4);
  }
  starShape(ctx, x, baseY - 22, 10, "#fff3cf");
}

// ------------------------------------------------------------------
// 23. The Wizard's Tower — a dragon, potions and a cat in a hat.
// ------------------------------------------------------------------
export function paintWizard(ctx, variant) {
  const rand = seededRandom(777333);
  const twin = variant === "B";

  verticalSky(ctx, [[0, "#160f3d"], [0.5, "#2c1a5e"], [0.85, "#4a2a72"], [1, "#5e367e"]], 600, 440);
  starField(ctx, rand, 170, 360, "#ffffff", 1.7);
  crescentMoon(ctx, 92, 84, 27, "#ffeec2", twin);
  // A constellation (a difference: gone in B).
  if (!twin) {
    const stars = [[478, 54], [506, 78], [534, 60], [556, 90], [522, 104]];
    ctx.strokeStyle = "rgba(200,168,255,0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    stars.forEach(([sx, sy], i) => { if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy); });
    ctx.stroke();
    for (const [sx, sy] of stars) sparkle(ctx, sx, sy, 8.6, "#e8dcff");
  }
  cloud(ctx, 220, 110, 0.6, "#3d2c6e", 0.75);
  cloud(ctx, 470, 190, 0.5, "#463374", 0.7);
  // Magic sparkles drifting.
  for (let i = 0; i < 34; i++) {
    ctx.globalAlpha = 0.35 + rand() * 0.6;
    sparkle(ctx, rand() * 600, 60 + rand() * 360, 3.4 + rand() * 4,
      ["#c8a8ff", "#7ae0c8", "#ffe9a3"][i % 3]);
  }
  ctx.globalAlpha = 1;

  // Hills and the tower's rocky crag.
  ctx.fillStyle = "#241448";
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(140, 420, 300, 448);
  ctx.quadraticCurveTo(470, 474, 600, 440);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  polygon(ctx, [[196, 540], [238, 452], [362, 452], [410, 540]], "#3a2a5e");
  polygon(ctx, [[238, 452], [300, 452], [286, 540], [196, 540]], "rgba(255,255,255,0.1)");
  for (let i = 0; i < 18; i++) {
    ctx.globalAlpha = 0.4 + rand() * 0.5;
    ellipse(ctx, 210 + rand() * 190, 466 + rand() * 66, 10 + rand() * 12, 5 + rand() * 5,
      rand() > 0.5 ? "#4a3672" : "#2c1e4e");
  }
  ctx.globalAlpha = 1;

  paintTower(ctx, twin);
  paintDragon(ctx, twin);
  // A floating spell book (a difference: its cover).
  paintFloatingBook(ctx, twin);
  // Owl on a crooked branch (a difference: asleep in B).
  ctx.strokeStyle = "#3a2a4e";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(28, 392);
  ctx.quadraticCurveTo(84, 348, 152, 338);
  ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(70, 364);
  ctx.quadraticCurveTo(96, 336, 104, 308);
  ctx.stroke();
  paintOwlWizard(ctx, 152, 314, twin);
  // A lantern on the path (a difference: its colour).
  strokeLine(ctx, 222, 512, 222, 430, "#2b2140", 7);
  polygon(ctx, [[206, 512], [238, 512], [230, 488], [214, 488]], "#2b2140");
  const lantern = twin ? "#ff8ab0" : "#7ae0c8";
  glow(ctx, 222, 416, 48, lantern, 0.8);
  fillRoundRect(ctx, 208, 400, 28, 32, 7, lantern);
  disc(ctx, 217, 409, 4.4, "#ffffff");
  polygon(ctx, [[204, 402], [240, 402], [222, 384]], "#2b2140");
  disc(ctx, 222, 382, 3.8, "#2b2140");
  // Crystals (a difference: their colour).
  paintCrystalsWizard(ctx, 122, 512, twin ? "#ff8ab0" : "#7ae0c8");
  paintCrystalsWizard(ctx, 548, 524, "#c8a8ff");
  // Mushrooms (a difference: their colour).
  paintMushroomsWizard(ctx, 502, 520, twin ? "#63b8e0" : "#9a5fd0");
  paintMushroomsWizard(ctx, 64, 528, "#e8544e");
  // The wizard's cat in a pointy hat (a difference: the hat).
  paintWizardCat(ctx, twin);
  // A broom leaning on the tower (a difference: its ribbon).
  paintBroom(ctx, twin);
  // Winding path of stepping stones.
  for (const [sx, sy, sr] of [[262, 528, 26], [300, 514, 22], [330, 500, 18]]) {
    ellipse(ctx, sx, sy, sr, sr * 0.34, "#5e4a8c");
    ellipse(ctx, sx - 4, sy - 3, sr * 0.6, sr * 0.2, "#7a62a8");
  }
  finishPainting(ctx, rand, "rgba(12,6,40,0.32)");
}

function paintTower(ctx, twin) {
  const cx = 300, baseY = 470;
  ellipse(ctx, cx, baseY + 8, 104, 14, "rgba(0,0,0,0.5)");
  // Crooked stone tower, leaning slightly.
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.rotate(-0.018);
  const towerGrad = ctx.createLinearGradient(-64, 0, 64, 0);
  towerGrad.addColorStop(0, "#5e5480");
  towerGrad.addColorStop(0.4, "#8a7fae");
  towerGrad.addColorStop(1, "#4a4066");
  ctx.fillStyle = towerGrad;
  ctx.beginPath();
  ctx.moveTo(-62, 0);
  ctx.quadraticCurveTo(-56, -160, -44, -288);
  ctx.lineTo(44, -288);
  ctx.quadraticCurveTo(56, -160, 62, 0);
  ctx.closePath();
  ctx.fill();
  // Stone courses.
  ctx.strokeStyle = "rgba(40,32,66,0.55)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    const y = -36 - i * 30;
    const half = 60 - i * 1.8;
    ctx.beginPath();
    ctx.moveTo(-half, y);
    ctx.quadraticCurveTo(0, y - 7, half, y);
    ctx.stroke();
    for (let j = 0; j < 4; j++) {
      const bx = -half + 18 + j * (half / 2.2) + (i % 2) * 12;
      ctx.beginPath();
      ctx.moveTo(bx, y);
      ctx.lineTo(bx, y - 28);
      ctx.stroke();
    }
  }
  // Ivy climbing the stones.
  ctx.strokeStyle = "#2c7d52";
  ctx.lineWidth = 4.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-52, -6);
  ctx.bezierCurveTo(-30, -80, -58, -140, -40, -216);
  ctx.stroke();
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    const ix = -46 + Math.sin(t * 9) * 12, iy = -14 - t * 196;
    ellipse(ctx, ix, iy, 9, 5.4, i % 2 ? "#35935f" : "#57a86e", t * 4);
  }
  // Conical roof with a weathervane star.
  polygon(ctx, [[-72, -282], [72, -282], [6, -392]], "#5e2a72");
  polygon(ctx, [[-72, -282], [6, -392], [-16, -282]], "rgba(255,255,255,0.18)");
  ctx.strokeStyle = "rgba(30,14,52,0.6)";
  ctx.lineWidth = 3.4;
  for (let i = 0; i < 5; i++) {
    const t = i / 5;
    ctx.beginPath();
    ctx.moveTo(-72 + t * 62, -282 - t * 86);
    ctx.quadraticCurveTo(0, -292 - t * 86, 72 - t * 58, -282 - t * 86);
    ctx.stroke();
  }
  strokeLine(ctx, 6, -392, 6, -424, "#c8a8ff", 4);
  starShape(ctx, 6, -434, 13, "#ffc95e");
  glow(ctx, 6, -434, 34, "#ffc95e", 0.6);
  polygon(ctx, [[6, -418], [40, -411], [6, -403]], "#ff5ea8");
  // The great round window (a difference: its glow colour).
  const windowGlow = twin ? "#7ae0c8" : "#ffc95e";
  glow(ctx, 0, -226, 66, windowGlow, 0.75);
  disc(ctx, 0, -226, 34, "#3a2a5e");
  disc(ctx, 0, -226, 28, windowGlow);
  disc(ctx, -8, -236, 15, "rgba(255,255,255,0.55)");
  ctx.strokeStyle = "#3a2a5e";
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.arc(0, -226, 28, 0, Math.PI * 2); ctx.stroke();
  strokeLine(ctx, -28, -226, 28, -226, "#3a2a5e", 4);
  strokeLine(ctx, 0, -254, 0, -198, "#3a2a5e", 4);
  // A silhouette reading inside.
  disc(ctx, 6, -234, 9, "rgba(58,42,94,0.9)");
  polygon(ctx, [[-4, -242], [16, -242], [6, -262]], "rgba(58,42,94,0.9)");
  fillRoundRect(ctx, -16, -220, 30, 20, 4, "rgba(58,42,94,0.9)");
  // Potion shelf window (a difference: one bottle's colour).
  fillRoundRect(ctx, 18, -168, 46, 58, 10, "#3a2a5e");
  fillRoundRect(ctx, 22, -164, 38, 50, 8, "#241448");
  glow(ctx, 41, -139, 40, "#9a5fd0", 0.45);
  const bottles = [
    { x: 30, h: 26, colour: "#57c86e" },
    { x: 42, h: 34, colour: twin ? "#ff8a5e" : "#63b8e0" },
    { x: 53, h: 22, colour: "#ff5ea8" },
  ];
  for (const bottle of bottles) {
    fillRoundRect(ctx, bottle.x - 5.4, -118 - bottle.h, 10.8, bottle.h, 5, bottle.colour);
    fillRoundRect(ctx, bottle.x - 2.6, -124 - bottle.h, 5.2, 8, 2.4, bottle.colour);
    disc(ctx, bottle.x - 2, -124 - bottle.h + 12, 2, "rgba(255,255,255,0.8)");
    disc(ctx, bottle.x + 2, -118 - bottle.h + 8, 1.7, "rgba(255,255,255,0.65)");
  }
  ctx.fillStyle = "#5e4a8c";
  ctx.fillRect(18, -118, 46, 6);
  // Small window left.
  windowPane(ctx, -48, -158, 24, 34, true, "#3a2a5e");
  // Door with a crescent knocker.
  fillRoundRect(ctx, -26, -96, 52, 96, 24, "#5e3a20");
  ctx.strokeStyle = "rgba(40,22,10,0.7)";
  ctx.lineWidth = 3;
  for (const dx of [-13, 0, 13]) {
    ctx.beginPath(); ctx.moveTo(dx, -92); ctx.lineTo(dx, -4); ctx.stroke();
  }
  ctx.strokeStyle = "#ffc95e";
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.arc(14, -52, 9, 0, Math.PI * 2); ctx.stroke();
  disc(ctx, 14, -62, 4, "#ffc95e");
  glow(ctx, 0, -60, 54, "#ffc95e", 0.3);
  // Lanterns flanking the door.
  for (const side of [-1, 1]) {
    glow(ctx, side * 44, -84, 30, "#ffc95e", 0.7);
    fillRoundRect(ctx, side * 44 - 9, -96, 18, 24, 5, "#ffc95e");
    polygon(ctx, [[side * 44 - 12, -94], [side * 44 + 12, -94], [side * 44, -108]], "#3a2a5e");
  }
  ctx.restore();
}

function paintDragon(ctx, twin) {
  const x = 452, y = 150;
  ctx.save();
  ctx.translate(x, y);
  // Tail curling behind.
  ctx.strokeStyle = "#2c9d5e";
  ctx.lineWidth = 15;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(38, 22);
  ctx.bezierCurveTo(84, 34, 104, 6, 96, -26);
  ctx.stroke();
  polygon(ctx, [[96, -40], [110, -18], [84, -16]], "#57c86e");
  // Far wing.
  ctx.fillStyle = "#1d7d4e";
  ctx.beginPath();
  ctx.moveTo(6, -14);
  ctx.quadraticCurveTo(44, -72, 92, -84);
  ctx.quadraticCurveTo(72, -48, 76, -22);
  ctx.quadraticCurveTo(48, -34, 34, -8);
  ctx.closePath();
  ctx.fill();
  // Body.
  ellipse(ctx, 0, 6, 52, 30, "#35b56e", -0.12);
  ellipse(ctx, -6, 18, 36, 19, "#d8f2c8", -0.12);
  ctx.strokeStyle = "rgba(30,110,60,0.6)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(-28 + i * 15, 22 - i * 2, 11, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }
  // Back spikes.
  for (let i = 0; i < 6; i++) {
    const sx = -38 + i * 16, sy = -20 + Math.abs(i - 2.4) * 4;
    polygon(ctx, [[sx - 7, sy + 6], [sx + 7, sy + 6], [sx, sy - 12]], "#ffd94e");
  }
  // Near wing (a difference: its colour).
  const wing = twin ? "#9a5fd0" : "#57c86e";
  const wingDark = twin ? "#7a3b8c" : "#2c9d5e";
  ctx.fillStyle = wing;
  ctx.beginPath();
  ctx.moveTo(-6, -16);
  ctx.quadraticCurveTo(18, -88, 74, -108);
  ctx.quadraticCurveTo(58, -66, 66, -34);
  ctx.quadraticCurveTo(40, -52, 26, -20);
  ctx.quadraticCurveTo(10, -34, -6, -16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = hexWithAlpha(wingDark, 0.55);
  ctx.beginPath();
  ctx.moveTo(-6, -16);
  ctx.quadraticCurveTo(18, -88, 74, -108);
  ctx.quadraticCurveTo(44, -70, 30, -34);
  ctx.quadraticCurveTo(8, -34, -6, -16);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = wingDark;
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.moveTo(-6, -16);
  ctx.quadraticCurveTo(18, -88, 74, -108);
  ctx.stroke();
  // Legs tucked, claws out.
  ctx.strokeStyle = "#2c9d5e";
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(-30, 26); ctx.quadraticCurveTo(-44, 44, -36, 58); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, 28); ctx.quadraticCurveTo(38, 46, 30, 60); ctx.stroke();
  for (const [cx, cy] of [[-36, 60], [30, 62]]) {
    for (let i = -1; i <= 1; i++) {
      polygon(ctx, [[cx + i * 8 - 3, cy], [cx + i * 8 + 3, cy], [cx + i * 8, cy + 11]], "#fff6e6");
    }
  }
  // Neck and head, blowing a heart of smoke.
  ctx.strokeStyle = "#35b56e";
  ctx.lineWidth = 26;
  ctx.beginPath();
  ctx.moveTo(-44, -6);
  ctx.quadraticCurveTo(-72, -24, -84, -48);
  ctx.stroke();
  ctx.save();
  ctx.translate(-88, -54);
  ctx.rotate(-0.24);
  ellipse(ctx, 0, 0, 27, 19, "#35b56e");
  ellipse(ctx, -20, 6, 16, 11, "#57c86e");
  disc(ctx, -32, 2, 3.4, "#1d5e3a");
  disc(ctx, -24, 9, 3, "#1d5e3a");
  // Horns and ear frills.
  polygon(ctx, [[8, -14], [18, -16], [22, -34]], "#ffd94e");
  polygon(ctx, [[20, -10], [29, -10], [36, -26]], "#ffd94e");
  ellipse(ctx, 22, 2, 12, 7, "#57c86e", 0.7);
  // Eye, cheek, toothy grin.
  disc(ctx, -4, -8, 6.4, "#ffffff");
  disc(ctx, -5, -8, 3.6, "#241a42");
  disc(ctx, -6.4, -9.8, 1.5, "#ffffff");
  disc(ctx, 4, 4, 6, "rgba(255,150,150,0.6)");
  ctx.strokeStyle = "rgba(20,80,44,0.85)";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(-16, 8, 13, 0.05 * Math.PI, 0.62 * Math.PI); ctx.stroke();
  polygon(ctx, [[-26, 14], [-20, 15], [-23, 23]], "#ffffff");
  polygon(ctx, [[-12, 17], [-6, 17], [-9, 25]], "#ffffff");
  ctx.restore();
  // Smoke heart from the nostrils.
  ctx.fillStyle = "rgba(255,184,201,0.9)";
  ctx.beginPath();
  const hx = -128, hy = -66;
  ctx.moveTo(hx, hy + 16);
  ctx.bezierCurveTo(hx - 26, hy - 4, hx - 12, hy - 24, hx - 3, hy - 16);
  ctx.bezierCurveTo(hx, hy - 13, hx, hy - 10, hx, hy - 7);
  ctx.bezierCurveTo(hx, hy - 10, hx, hy - 13, hx + 3, hy - 16);
  ctx.bezierCurveTo(hx + 12, hy - 24, hx + 26, hy - 4, hx, hy + 16);
  ctx.fill();
  for (let i = 0; i < 4; i++) {
    ctx.globalAlpha = 0.5 - i * 0.1;
    disc(ctx, -108 - i * 9, -52 - i * 5, 6 + i * 2.4, "#e8dcf4");
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function paintFloatingBook(ctx, twin) {
  const x = 182, y = 176;
  glow(ctx, x, y, 66, "#c8a8ff", 0.5);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.14);
  // Cover (a difference: its colour) and pages.
  const cover = twin ? "#2a9d8f" : "#7a3b8c";
  fillRoundRect(ctx, -52, -30, 104, 62, 9, cover);
  fillRoundRect(ctx, -46, -24, 44, 50, 6, "#fff6e6");
  fillRoundRect(ctx, 2, -24, 44, 50, 6, "#f2e8d8");
  ctx.strokeStyle = "rgba(140,110,80,0.8)";
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(-38, -14 + i * 9); ctx.lineTo(-10, -14 + i * 9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, -14 + i * 9); ctx.lineTo(38, -14 + i * 9); ctx.stroke();
  }
  starShape(ctx, -24, 2, 10, "#9a5fd0");
  crescentMoon(ctx, 24, 0, 9, "#f2a541", false);
  strokeLine(ctx, 0, -24, 0, 26, "rgba(140,110,80,0.9)", 3.4);
  // Ribbon bookmark.
  polygon(ctx, [[30, 26], [40, 26], [40, 52], [35, 45], [30, 52]], "#e02e4e");
  ctx.restore();
  // Sparkles and a trail of magic dust.
  sparkle(ctx, x - 62, y - 34, 9, "#ffe9a3");
  sparkle(ctx, x + 58, y - 22, 7.6, "#c8a8ff");
  sparkle(ctx, x + 44, y + 40, 6.4, "#7ae0c8");
  for (let i = 0; i < 8; i++) {
    ctx.globalAlpha = 0.65 - i * 0.07;
    disc(ctx, x - 30 - i * 13, y + 36 + Math.sin(i * 1.4) * 9, 3.4 - i * 0.3, "#c8a8ff");
  }
  ctx.globalAlpha = 1;
}

function paintOwlWizard(ctx, x, y, asleep) {
  ellipse(ctx, x, y + 18, 19, 24, "#5e4a8c");
  ellipse(ctx, x, y + 25, 12, 16, "#e8dcf4");
  disc(ctx, x - 9, y - 4, 10, "#e8dcf4");
  disc(ctx, x + 9, y - 4, 10, "#e8dcf4");
  polygon(ctx, [[x - 17, y - 13], [x - 7, y - 15], [x - 15, y - 26]], "#5e4a8c");
  polygon(ctx, [[x + 17, y - 13], [x + 7, y - 15], [x + 15, y - 26]], "#5e4a8c");
  if (asleep) {
    ctx.strokeStyle = "#2b2140";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(x - 9, y - 6, 5.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 9, y - 6, 5.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = "#c8a8ff";
    ctx.font = "bold italic 16px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("z", x + 20, y - 18);
    ctx.font = "bold italic 12px Georgia, serif";
    ctx.fillText("z", x + 30, y - 29);
  } else {
    disc(ctx, x - 9, y - 4, 5, "#2b2140");
    disc(ctx, x + 9, y - 4, 5, "#2b2140");
    disc(ctx, x - 7.4, y - 5.8, 1.8, "#ffffff");
    disc(ctx, x + 10.6, y - 5.8, 1.8, "#ffffff");
  }
  polygon(ctx, [[x - 4.4, y + 3], [x + 4.4, y + 3], [x, y + 9.6]], "#f2a541");
  ellipse(ctx, x - 18, y + 16, 7.6, 17, "#463374", 0.35);
  ellipse(ctx, x + 18, y + 16, 7.6, 17, "#463374", -0.35);
  // A tiny scarf.
  fillRoundRect(ctx, x - 13, y + 10, 26, 8, 4, "#ff8ab0");
  polygon(ctx, [[x + 6, y + 17], [x + 14, y + 17], [x + 12, y + 32], [x + 5, y + 29]], "#ff8ab0");
  strokeLine(ctx, x - 8, y + 40, x - 8, y + 47, "#f2a541", 3.4);
  strokeLine(ctx, x + 8, y + 40, x + 8, y + 47, "#f2a541", 3.4);
}

function paintCrystalsWizard(ctx, x, baseY, colour) {
  ellipse(ctx, x, baseY + 4, 46, 8, "rgba(0,0,0,0.45)");
  const shard = (sx, h, w, lean) => {
    polygon(ctx, [[x + sx - w, baseY], [x + sx + lean, baseY - h], [x + sx + w, baseY]], colour);
    polygon(ctx, [[x + sx, baseY], [x + sx + lean, baseY - h], [x + sx + w, baseY]],
      "rgba(255,255,255,0.42)");
  };
  shard(-26, 48, 14, -9);
  shard(0, 72, 17, 5);
  shard(28, 42, 13, 11);
  shard(13, 28, 10, 7);
  glow(ctx, x, baseY - 36, 56, colour, 0.45);
  sparkle(ctx, x + 7, baseY - 80, 8.6, "#ffffff");
  sparkle(ctx, x - 30, baseY - 56, 6.4, "#ffffff");
}

function paintMushroomsWizard(ctx, x, baseY, cap) {
  const mushroom = (mx, s, colour) => {
    ctx.save();
    ctx.translate(mx, baseY);
    ctx.scale(s, s);
    fillRoundRect(ctx, -7, -30, 14, 31, 7, "#f2e8f8");
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(0, -28, 24, Math.PI, 0);
    ctx.quadraticCurveTo(0, -16, -24, -28);
    ctx.closePath();
    ctx.fill();
    glow(ctx, 0, -34, 30, colour, 0.45);
    for (const [sx, sy, sr] of [[-11, -40, 4.4], [7, -46, 5], [15, -33, 3.8], [-2, -33, 3.4]]) {
      disc(ctx, sx, sy, sr, "#ffffff");
    }
    ctx.restore();
  };
  mushroom(x, 1.1, cap);
  mushroom(x - 34, 0.74, cap);
  mushroom(x + 32, 0.6, cap);
}

function paintWizardCat(ctx, twin) {
  const x = 472, baseY = 512;
  ellipse(ctx, x, baseY + 5, 44, 9, "rgba(0,0,0,0.5)");
  // Body sitting upright.
  ellipse(ctx, x, baseY - 30, 30, 32, "#2b2140");
  ellipse(ctx, x, baseY - 20, 19, 21, "#463374");
  ellipse(ctx, x - 26, baseY - 6, 15, 9, "#2b2140", 0.4);
  ellipse(ctx, x + 26, baseY - 6, 15, 9, "#2b2140", -0.4);
  // Tail curling round.
  ctx.strokeStyle = "#2b2140";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 26, baseY - 14);
  ctx.quadraticCurveTo(x + 54, baseY - 20, x + 50, baseY - 52);
  ctx.stroke();
  disc(ctx, x + 50, baseY - 56, 8, "#463374");
  // Head.
  disc(ctx, x, baseY - 76, 26, "#2b2140");
  polygon(ctx, [[x - 22, baseY - 90], [x - 8, baseY - 94], [x - 20, baseY - 112]], "#2b2140");
  polygon(ctx, [[x + 22, baseY - 90], [x + 8, baseY - 94], [x + 20, baseY - 112]], "#2b2140");
  polygon(ctx, [[x - 18, baseY - 93], [x - 11, baseY - 95], [x - 17, baseY - 105]], "#ff8ab0");
  polygon(ctx, [[x + 18, baseY - 93], [x + 11, baseY - 95], [x + 17, baseY - 105]], "#ff8ab0");
  disc(ctx, x - 10, baseY - 78, 4.6, "#7ae0c8");
  disc(ctx, x + 10, baseY - 78, 4.6, "#7ae0c8");
  ellipse(ctx, x - 10, baseY - 78, 1.8, 4, "#123a3a");
  ellipse(ctx, x + 10, baseY - 78, 1.8, 4, "#123a3a");
  disc(ctx, x, baseY - 68, 3.6, "#ff8ab0");
  ctx.strokeStyle = "rgba(255,220,240,0.85)";
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(x - 4.4, baseY - 64, 4.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 4.4, baseY - 64, 4.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  for (const side of [-1, 1]) {
    strokeLine(ctx, x + side * 14, baseY - 68, x + side * 30, baseY - 71, "rgba(255,255,255,0.75)", 1.9);
    strokeLine(ctx, x + side * 14, baseY - 63, x + side * 29, baseY - 60, "rgba(255,255,255,0.75)", 1.9);
  }
  // Pointy hat (a difference: its colour), tipped over one ear.
  const hat = twin ? "#2a9d8f" : "#7a3b8c";
  ctx.save();
  ctx.translate(x - 4, baseY - 96);
  ctx.rotate(-0.16);
  ellipse(ctx, 0, 0, 34, 9, hat);
  ctx.fillStyle = hat;
  ctx.beginPath();
  ctx.moveTo(-22, -2);
  ctx.quadraticCurveTo(-12, -52, 14, -74);
  ctx.quadraticCurveTo(4, -40, 20, -2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.beginPath();
  ctx.moveTo(-22, -2);
  ctx.quadraticCurveTo(-12, -52, 14, -74);
  ctx.quadraticCurveTo(-4, -44, -8, -2);
  ctx.closePath();
  ctx.fill();
  fillRoundRect(ctx, -21, -16, 42, 11, 5, "#ffc95e");
  starShape(ctx, -4, -38, 8.6, "#ffe9a3");
  crescentMoon(ctx, 8, -24, 7, "#ffe9a3", false);
  disc(ctx, 16, -76, 6.4, "#ffc95e");
  glow(ctx, 16, -76, 20, "#ffc95e", 0.6);
  ctx.restore();
  // A wand in one paw.
  strokeLine(ctx, x - 28, baseY - 34, x - 52, baseY - 72, "#8a6238", 5);
  starShape(ctx, x - 55, baseY - 78, 11, "#ffe9a3");
  glow(ctx, x - 55, baseY - 78, 30, "#ffc95e", 0.65);
  sparkle(ctx, x - 76, baseY - 94, 7, "#ffe9a3");
  sparkle(ctx, x - 40, baseY - 102, 5.6, "#c8a8ff");
}

function paintBroom(ctx, twin) {
  const x = 394, baseY = 460;
  ctx.save();
  ctx.translate(x, baseY);
  ctx.rotate(-0.3);
  // Handle.
  strokeLine(ctx, 0, 0, 0, -128, "#8a6238", 8);
  disc(ctx, 0, -132, 6, "#a8743c");
  // Bristles.
  ctx.fillStyle = "#d8a84e";
  ctx.beginPath();
  ctx.moveTo(-9, -6);
  ctx.quadraticCurveTo(-30, 34, -26, 52);
  ctx.lineTo(26, 52);
  ctx.quadraticCurveTo(30, 34, 9, -6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(140,95,36,0.8)";
  ctx.lineWidth = 3;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 2.6, 0);
    ctx.quadraticCurveTo(i * 6, 28, i * 7.4, 50);
    ctx.stroke();
  }
  // Binding ribbon (a difference: its colour).
  const ribbon = twin ? "#57c86e" : "#e02e4e";
  fillRoundRect(ctx, -13, -14, 26, 15, 6, ribbon);
  polygon(ctx, [[0, -8], [-18, -16], [-17, 2]], ribbon);
  polygon(ctx, [[0, -8], [18, -16], [17, 2]], ribbon);
  disc(ctx, 0, -7, 4.6, ribbon);
  ctx.restore();
  ellipse(ctx, x + 16, baseY + 54, 40, 8, "rgba(0,0,0,0.4)");
}

// ------------------------------------------------------------------
// 24. Safari Savanna — a giraffe, an elephant and a waterhole.
// ------------------------------------------------------------------
export function paintSavanna(ctx, variant) {
  const rand = seededRandom(20260707);
  const twin = variant === "B";

  verticalSky(ctx, [[0, "#7a3a6e"], [0.4, "#c85a5e"], [0.72, "#f28c4e"], [1, "#ffd98a"]], 600, 400);
  for (let i = 0; i < 30; i++) {
    ctx.globalAlpha = 0.25 + rand() * 0.5;
    disc(ctx, rand() * 600, rand() * 90, 0.8 + rand() * 1.3, "#ffffff");
  }
  ctx.globalAlpha = 1;
  // The great sun (a difference: its rays vanish in B).
  glow(ctx, 300, 196, 150, "#ffb340", 0.75);
  if (!twin) {
    ctx.strokeStyle = "rgba(255,201,94,0.85)";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.26;
      ctx.beginPath();
      ctx.moveTo(300 + Math.cos(a) * 74, 196 + Math.sin(a) * 74);
      ctx.lineTo(300 + Math.cos(a) * 94, 196 + Math.sin(a) * 94);
      ctx.stroke();
    }
  }
  disc(ctx, 300, 196, 64, "#ffb340");
  disc(ctx, 300, 196, 53, "#ffd94e");
  disc(ctx, 300, 196, 43, "#ffe9a3");
  // A cloud crossing the sky (a difference: gone in B).
  if (!twin) cloud(ctx, 122, 76, 0.78, "#ffb8c9", 0.85);
  cloud(ctx, 486, 64, 0.6, "#ffc9d9", 0.8);
  // Birds on the wing (one is a difference: gone in B).
  gull(ctx, 428, 128, 12, "#5e2a3e", 0.5);
  if (!twin) gull(ctx, 472, 106, 13, "#5e2a3e", 0.55);
  gull(ctx, 512, 140, 10, "#5e2a3e", 0.45);
  gull(ctx, 168, 150, 10, "#5e2a3e", 0.5);

  // Distant hills and a flat-topped kopje.
  polygon(ctx, [[-20, 420], [120, 336], [260, 420]], "#8c4a52");
  polygon(ctx, [[340, 420], [478, 348], [620, 420]], "#7a3f4a");
  polygon(ctx, [[196, 420], [238, 372], [330, 372], [366, 420]], "#96604e");
  ellipse(ctx, 282, 372, 52, 9, "#a8745e");

  // Golden grassland.
  const grass = ctx.createLinearGradient(0, 404, 0, 540);
  grass.addColorStop(0, "#e8b25c");
  grass.addColorStop(1, "#c98a3c");
  ctx.fillStyle = grass;
  ctx.beginPath();
  ctx.moveTo(0, 428);
  ctx.quadraticCurveTo(200, 404, 400, 420);
  ctx.quadraticCurveTo(520, 430, 600, 418);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  // Grass tufts.
  ctx.strokeStyle = "#a8742c";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  for (let i = 0; i < 70; i++) {
    const gx = rand() * 600, gy = 434 + rand() * 100;
    const gh = 12 + rand() * 16;
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    for (let b = -1; b <= 1; b++) {
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + b * 5, gy - gh * 0.6, gx + b * 9, gy - gh);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;

  paintAcacia(ctx, twin, rand);
  paintGiraffe(ctx, twin);
  paintElephantSavanna(ctx, twin);
  paintZebra(ctx, twin);
  paintLion(ctx, twin);
  // A meerkat on lookout (a difference: gone in B).
  if (!twin) paintMeerkat(ctx, 92, 512);
  // The waterhole with a lily (a difference: its colour).
  ellipse(ctx, 262, 508, 108, 27, "#3a9db8");
  ellipse(ctx, 262, 504, 96, 22, "#63c8e0");
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.ellipse(262, 506, 84, 18, 0, Math.PI * 1.06, Math.PI * 1.7);
  ctx.stroke();
  for (const [rx, ry, rr] of [[206, 500, 26], [322, 514, 32], [262, 520, 20]]) {
    ctx.strokeStyle = "rgba(255,255,255,0.6)";
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(rx, ry, rr, rr * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = "#2c9d5e";
  ctx.beginPath();
  ctx.ellipse(226, 510, 24, 10, 0, 0.3, Math.PI * 2 - 0.3);
  ctx.lineTo(226, 510);
  ctx.closePath();
  ctx.fill();
  const lily = twin ? "#63b8e0" : "#ff8ab0";
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, 262 + Math.cos(a) * 9, 494 + Math.sin(a) * 5, 8.6, 5, lily, a);
  }
  disc(ctx, 262, 494, 5.4, "#ffd94e");
  // A safari jeep at the edge (a difference: its flag).
  paintJeep(ctx, twin);
  // A butterfly (a difference: its colour).
  paintButterflyBig(ctx, 212, 324, twin ? "#63b8e0" : "#ff8a5e");
  paintButterflyBig(ctx, 404, 286, "#c8a8ff");
  finishPainting(ctx, rand, "rgba(90,36,30,0.22)");
}

function paintAcacia(ctx, twin, rand) {
  const x = 112, baseY = 472;
  ellipse(ctx, x, baseY + 8, 96, 13, "rgba(120,70,30,0.45)");
  ctx.strokeStyle = "#5e3a24";
  ctx.lineCap = "round";
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x - 6, baseY - 90, x + 2, baseY - 168);
  ctx.stroke();
  ctx.lineWidth = 10;
  for (const [ex, ey] of [[-92, -226], [88, -232], [-44, -248], [48, -252], [0, -258]]) {
    ctx.beginPath();
    ctx.moveTo(x + 2, baseY - 158);
    ctx.quadraticCurveTo(x + ex * 0.5, baseY - 206, x + ex, baseY + ey);
    ctx.stroke();
  }
  // Flat umbrella canopy; one blossom cluster is a difference.
  const blobs = [
    [-96, -240, 52], [92, -246, 54], [-44, -264, 58], [52, -268, 56], [0, -280, 62],
  ];
  blobs.forEach(([bx, by, br], i) => {
    const isDiff = twin && i === 2;
    ellipse(ctx, x + bx, baseY + by, br, br * 0.42, isDiff ? "#e89ac0" : "#4a7d3c");
    ellipse(ctx, x + bx - br * 0.28, baseY + by - br * 0.2, br * 0.62, br * 0.28,
      isDiff ? "#ffb8d9" : "#63954e");
  });
  for (let i = 0; i < 50; i++) {
    const bx = (rand() - 0.5) * 270, by = -296 + rand() * 66;
    ctx.globalAlpha = 0.45 + rand() * 0.55;
    disc(ctx, x + bx, baseY + by, 2.6 + rand() * 2.6,
      rand() > 0.8 ? "#ffd94e" : "#7ab85e");
  }
  ctx.globalAlpha = 1;
  // Weaver-bird nests dangling.
  for (const [nx, ny] of [[-70, -206], [64, -212], [6, -224]]) {
    strokeLine(ctx, x + nx, baseY + ny - 22, x + nx, baseY + ny, "#5e3a24", 3);
    ellipse(ctx, x + nx, baseY + ny + 12, 13, 17, "#c9a86e");
    ellipse(ctx, x + nx, baseY + ny + 20, 7, 9, "#8a6238");
  }
  // A leopard asleep on a low branch... (a very relaxed silhouette)
  ctx.strokeStyle = "#5e3a24";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x + 4, baseY - 120);
  ctx.quadraticCurveTo(x + 62, baseY - 132, x + 104, baseY - 122);
  ctx.stroke();
  ellipse(ctx, x + 62, baseY - 140, 34, 13, "#e8a13c");
  disc(ctx, x + 94, baseY - 142, 13, "#e8a13c");
  polygon(ctx, [[x + 86, baseY - 152], [x + 93, baseY - 153], [x + 88, baseY - 163]], "#e8a13c");
  polygon(ctx, [[x + 98, baseY - 153], [x + 105, baseY - 151], [x + 102, baseY - 162]], "#e8a13c");
  for (const [sx, sy] of [[38, -146], [56, -138], [72, -148], [48, -132], [84, -136]]) {
    disc(ctx, x + sx, baseY + sy, 3.6, "#7a4a20");
  }
  ctx.strokeStyle = "#e8a13c";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x + 30, baseY - 136);
  ctx.quadraticCurveTo(x + 14, baseY - 108, x + 24, baseY - 88);
  ctx.stroke();
  ellipse(ctx, x + 44, baseY - 124, 9, 14, "#e8a13c", 0.3);
  ctx.strokeStyle = "rgba(90,50,20,0.85)";
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x + 97, baseY - 144, 4.6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
}

function paintGiraffe(ctx, twin) {
  const x = 332, baseY = 500;
  ellipse(ctx, x, baseY + 6, 74, 11, "rgba(120,70,30,0.45)");
  // Long legs with knees.
  ctx.strokeStyle = "#e8b25c";
  ctx.lineWidth = 15;
  ctx.lineCap = "round";
  for (const [lx, bend] of [[-42, -6], [-26, 7], [30, -6], [46, 7]]) {
    ctx.beginPath();
    ctx.moveTo(x + lx, baseY - 104);
    ctx.quadraticCurveTo(x + lx + bend, baseY - 52, x + lx + bend * 0.5, baseY - 6);
    ctx.stroke();
    ellipse(ctx, x + lx + bend * 0.5, baseY - 3, 10, 5.4, "#8a5a34");
  }
  // Body.
  ellipse(ctx, x, baseY - 128, 62, 38, "#f2c46e", -0.06);
  ellipse(ctx, x - 10, baseY - 140, 40, 24, "rgba(255,240,200,0.5)", -0.06);
  // Spots (a difference: they vanish in B).
  if (!twin) {
    const spots = [[-40, -142, 13], [-12, -152, 15], [18, -146, 13], [42, -132, 11],
      [-26, -118, 12], [6, -122, 14], [34, -112, 10], [-48, -120, 10]];
    for (const [sx, sy, sr] of spots) {
      ellipse(ctx, x + sx, baseY + sy, sr, sr * 0.78, "#c97a34", sx * 0.02);
    }
  }
  // Tail with a tuft.
  ctx.strokeStyle = "#e8b25c";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x - 60, baseY - 142);
  ctx.quadraticCurveTo(x - 78, baseY - 100, x - 70, baseY - 62);
  ctx.stroke();
  ellipse(ctx, x - 70, baseY - 52, 8, 15, "#8a5a34");
  // The great neck, rising to the treetops.
  ctx.strokeStyle = "#f2c46e";
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.moveTo(x + 44, baseY - 140);
  ctx.quadraticCurveTo(x + 76, baseY - 216, x + 82, baseY - 292);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,240,200,0.55)";
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(x + 36, baseY - 146);
  ctx.quadraticCurveTo(x + 64, baseY - 216, x + 70, baseY - 288);
  ctx.stroke();
  if (!twin) {
    for (const [sx, sy, sr] of [[58, -186, 11], [70, -226, 12], [78, -264, 10], [50, -158, 9]]) {
      ellipse(ctx, x + sx, baseY + sy, sr, sr * 0.8, "#c97a34", 0.4);
    }
  }
  // Mane along the neck.
  ctx.strokeStyle = "#a85a2c";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x + 58, baseY - 152);
  ctx.quadraticCurveTo(x + 92, baseY - 224, x + 96, baseY - 292);
  ctx.stroke();
  // Head with ossicones and long lashes.
  ctx.save();
  ctx.translate(x + 88, baseY - 306);
  ctx.rotate(0.28);
  ellipse(ctx, 0, 0, 30, 19, "#f2c46e");
  ellipse(ctx, 22, 7, 17, 12, "#f7d8a0");
  disc(ctx, 34, 4, 3.8, "#8a5a34");
  disc(ctx, 28, 12, 3, "#8a5a34");
  ellipse(ctx, -16, -12, 13, 7, "#f2c46e", -0.6);
  ellipse(ctx, -16, -12, 8, 4, "#ffb8c9", -0.6);
  for (const ox of [-4, 12]) {
    strokeLine(ctx, ox, -14, ox + 2, -34, "#e8b25c", 8);
    disc(ctx, ox + 2, -38, 7.6, "#8a5a34");
  }
  disc(ctx, 6, -6, 5, "#241a42");
  disc(ctx, 7.8, -7.8, 1.9, "#ffffff");
  ctx.strokeStyle = "#241a42";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(10 + i * 3, -11);
    ctx.lineTo(15 + i * 3.4, -17);
    ctx.stroke();
  }
  disc(ctx, 16, 6, 6, "rgba(255,150,110,0.55)");
  ctx.strokeStyle = "rgba(140,84,40,0.85)";
  ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.arc(24, 10, 8, 0.1 * Math.PI, 0.7 * Math.PI); ctx.stroke();
  // A leafy snack in her mouth.
  ctx.strokeStyle = "#2c9d5e";
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.moveTo(36, 12);
  ctx.quadraticCurveTo(52, 18, 60, 30);
  ctx.stroke();
  ellipse(ctx, 52, 24, 11, 5.4, "#57a86e", 0.7);
  ellipse(ctx, 62, 34, 10, 5, "#2c9d5e", 1);
  ctx.restore();
  // A little oxpecker riding along.
  ellipse(ctx, x - 18, baseY - 172, 11, 8, "#8a94a8", -0.3);
  disc(ctx, x - 8, baseY - 178, 6.4, "#8a94a8");
  polygon(ctx, [[x - 2, baseY - 180], [x + 8, baseY - 176], [x - 2, baseY - 173]], "#f2a541");
  disc(ctx, x - 6, baseY - 180, 1.9, "#241a42");
  ellipse(ctx, x - 20, baseY - 170, 8, 5, "#5e6e8c", -0.4);
}

function paintElephantSavanna(ctx, twin) {
  const x = 472, baseY = 506;
  ellipse(ctx, x, baseY + 6, 88, 12, "rgba(120,70,30,0.45)");
  for (const lx of [-54, -30, 36, 58]) {
    fillRoundRect(ctx, x + lx - 14, baseY - 66, 28, 68, 12, "#9aa6b8");
    ellipse(ctx, x + lx, baseY + 1, 16, 6.4, "#8a94a8");
    for (let i = -1; i <= 1; i++) disc(ctx, x + lx + i * 9, baseY - 3, 3.4, "#f4f8ff");
  }
  ellipse(ctx, x, baseY - 102, 78, 56, "#aab6c8");
  ellipse(ctx, x - 18, baseY - 120, 48, 34, "rgba(255,255,255,0.3)");
  // Saddle blanket (a difference: its colour).
  const blanket = twin ? "#2a9d8f" : "#e86a9e";
  fillRoundRect(ctx, x - 48, baseY - 156, 96, 52, 14, blanket);
  ctx.strokeStyle = "#fff3cf";
  ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.roundRect(x - 40, baseY - 148, 80, 36, 10); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    disc(ctx, x - 32 + i * 16, baseY - 130, 5, "#fff3cf");
  }
  for (let i = 0; i < 8; i++) {
    disc(ctx, x - 44 + i * 12.6, baseY - 100, 4.4, "#ffc95e");
  }
  // Head, great ear, trunk spraying water.
  disc(ctx, x + 70, baseY - 126, 38, "#aab6c8");
  ellipse(ctx, x + 50, baseY - 118, 26, 36, "#8a94a8", 0.3);
  ellipse(ctx, x + 50, baseY - 118, 17, 26, "#d8b8c8", 0.3);
  ctx.strokeStyle = "#aab6c8";
  ctx.lineWidth = 20;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 98, baseY - 112);
  ctx.quadraticCurveTo(x + 128, baseY - 82, x + 116, baseY - 38);
  ctx.stroke();
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(x + 116, baseY - 40);
  ctx.quadraticCurveTo(x + 110, baseY - 18, x + 94, baseY - 16);
  ctx.stroke();
  // Water spray from the trunk tip.
  ctx.fillStyle = "#9fd8f0";
  for (const [dx, dy, r] of [[86, -34, 5], [72, -48, 4.4], [58, -56, 4], [80, -62, 3.6],
    [64, -72, 3.2], [92, -52, 3.4]]) {
    disc(ctx, x + dx, baseY + dy, r, "#9fd8f0");
  }
  ctx.strokeStyle = "#fff6e6";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + 92, baseY - 98);
  ctx.quadraticCurveTo(x + 110, baseY - 84, x + 114, baseY - 66);
  ctx.stroke();
  disc(ctx, x + 78, baseY - 134, 4.8, "#241a42");
  disc(ctx, x + 79.8, baseY - 135.8, 1.8, "#ffffff");
  disc(ctx, x + 88, baseY - 116, 7, "rgba(255,150,170,0.5)");
  // A baby elephant peeking from behind.
  ellipse(ctx, x - 84, baseY - 34, 30, 24, "#b8c2d4");
  disc(ctx, x - 58, baseY - 46, 19, "#b8c2d4");
  ellipse(ctx, x - 68, baseY - 42, 13, 17, "#9aa6b8", 0.3);
  ctx.strokeStyle = "#b8c2d4";
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(x - 42, baseY - 40);
  ctx.quadraticCurveTo(x - 28, baseY - 26, x - 34, baseY - 10);
  ctx.stroke();
  disc(ctx, x - 52, baseY - 50, 3.4, "#241a42");
  disc(ctx, x - 46, baseY - 40, 4.6, "rgba(255,150,170,0.55)");
  fillRoundRect(ctx, x - 102, baseY - 26, 16, 28, 7, "#aab6c8");
  fillRoundRect(ctx, x - 74, baseY - 26, 16, 28, 7, "#aab6c8");
  // Tail.
  ctx.strokeStyle = "#9aa6b8";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 76, baseY - 120);
  ctx.quadraticCurveTo(x - 92, baseY - 86, x - 84, baseY - 56);
  ctx.stroke();
  ellipse(ctx, x - 84, baseY - 50, 7, 12, "#6e788e");
}

function paintZebra(ctx, twin) {
  const x = 152, baseY = 512;
  ellipse(ctx, x, baseY + 5, 72, 10, "rgba(120,70,30,0.45)");
  ctx.strokeStyle = "#f4f0e8";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  for (const [lx, bend] of [[-40, -5], [-24, 6], [28, -5], [44, 6]]) {
    ctx.beginPath();
    ctx.moveTo(x + lx, baseY - 82);
    ctx.quadraticCurveTo(x + lx + bend, baseY - 42, x + lx + bend * 0.5, baseY - 6);
    ctx.stroke();
    ellipse(ctx, x + lx + bend * 0.5, baseY - 3, 9.4, 5, "#3a3f52");
    // Leg stripes.
    ctx.strokeStyle = "#2b2f42";
    ctx.lineWidth = 5;
    for (const ly of [-58, -38, -20]) {
      ctx.beginPath();
      ctx.moveTo(x + lx - 6, baseY + ly);
      ctx.lineTo(x + lx + 7, baseY + ly + 3);
      ctx.stroke();
    }
    ctx.strokeStyle = "#f4f0e8";
    ctx.lineWidth = 14;
  }
  // Body with stripes; one stripe is a difference (turns pink).
  ellipse(ctx, x, baseY - 104, 60, 36, "#f7f3ea", -0.04);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, baseY - 104, 60, 36, -0.04, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 8; i++) {
    const sx = x - 52 + i * 15;
    ctx.fillStyle = twin && i === 4 ? "#ff5ea8" : "#2b2f42";
    ctx.save();
    ctx.translate(sx, baseY - 104);
    ctx.rotate(0.32 - i * 0.05);
    ctx.fillRect(-4.6, -44, 9.2, 88);
    ctx.restore();
  }
  ctx.fillStyle = "rgba(255,220,190,0.35)";
  ellipse(ctx, x - 14, baseY - 118, 38, 20, "rgba(255,220,190,0.35)", -0.1);
  ctx.restore();
  // Tail.
  ctx.strokeStyle = "#f4f0e8";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 58, baseY - 118);
  ctx.quadraticCurveTo(x - 74, baseY - 82, x - 66, baseY - 50);
  ctx.stroke();
  ellipse(ctx, x - 66, baseY - 42, 7.6, 14, "#2b2f42");
  // Neck and head bent to graze.
  ctx.strokeStyle = "#f7f3ea";
  ctx.lineWidth = 30;
  ctx.beginPath();
  ctx.moveTo(x + 46, baseY - 116);
  ctx.quadraticCurveTo(x + 78, baseY - 96, x + 84, baseY - 58);
  ctx.stroke();
  ctx.strokeStyle = "#2b2f42";
  ctx.lineWidth = 6;
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const nx = x + 52 + t * 28, ny = baseY - 112 + t * 44;
    ctx.beginPath();
    ctx.moveTo(nx - 12, ny - 8);
    ctx.lineTo(nx + 12, ny + 10);
    ctx.stroke();
  }
  // Striped mane.
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const mx = x + 40 + t * 40, my = baseY - 136 + t * 62;
    polygon(ctx, [[mx - 5, my + 8], [mx + 9, my + 4], [mx + 2, my - 16]],
      i % 2 ? "#f7f3ea" : "#2b2f42");
  }
  ctx.save();
  ctx.translate(x + 88, baseY - 48);
  ctx.rotate(0.72);
  ellipse(ctx, 0, 0, 27, 16, "#f7f3ea");
  ellipse(ctx, 20, 4, 14, 10.6, "#d8d2c4");
  disc(ctx, 30, 2, 3.6, "#3a3f52");
  ellipse(ctx, -14, -12, 11, 6, "#f7f3ea", -0.6);
  ellipse(ctx, -14, -12, 6.4, 3.4, "#ffb8c9", -0.6);
  disc(ctx, 2, -6, 4.4, "#241a42");
  disc(ctx, 3.6, -7.6, 1.6, "#ffffff");
  ctx.strokeStyle = "#2b2f42";
  ctx.lineWidth = 5;
  for (const sx of [-12, 0]) {
    ctx.beginPath();
    ctx.moveTo(sx, -14);
    ctx.lineTo(sx + 5, 12);
    ctx.stroke();
  }
  disc(ctx, 12, 7, 5.4, "rgba(255,150,150,0.5)");
  ctx.restore();
  // Grass in the mouth.
  ctx.strokeStyle = "#57a86e";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (const bend of [-8, 0, 8]) {
    ctx.beginPath();
    ctx.moveTo(x + 108, baseY - 26);
    ctx.quadraticCurveTo(x + 112 + bend, baseY - 40, x + 118 + bend * 1.6, baseY - 48);
    ctx.stroke();
  }
}

function paintLion(ctx, twin) {
  const x = 422, baseY = 516;
  ellipse(ctx, x, baseY + 5, 70, 10, "rgba(120,70,30,0.45)");
  // Lying body, paws stretched out.
  ellipse(ctx, x, baseY - 30, 58, 27, "#e8b25c");
  ellipse(ctx, x - 6, baseY - 20, 40, 17, "#f2d8a0");
  fillRoundRect(ctx, x + 26, baseY - 22, 52, 17, 8.6, "#e8b25c");
  fillRoundRect(ctx, x + 20, baseY - 38, 48, 16, 8, "#e0a84e");
  ellipse(ctx, x + 80, baseY - 13, 13, 8.6, "#f2d8a0");
  ellipse(ctx, x + 70, baseY - 29, 12, 8, "#f2d8a0");
  for (const px of [74, 82, 90]) {
    strokeLine(ctx, x + px, baseY - 18, x + px, baseY - 9, "rgba(140,84,40,0.7)", 2.6);
  }
  // Tail curling round with a tuft.
  ctx.strokeStyle = "#e8b25c";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 54, baseY - 34);
  ctx.bezierCurveTo(x - 88, baseY - 30, x - 92, baseY - 62, x - 72, baseY - 76);
  ctx.stroke();
  ellipse(ctx, x - 70, baseY - 82, 10, 14, "#8a5a34", 0.4);
  // The great mane (a difference: its colour).
  const mane = twin ? "#c85a3c" : "#a85a2c";
  const maneLight = twin ? "#e87a4e" : "#c97a34";
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    ellipse(ctx, x + 34 + Math.cos(a) * 40, baseY - 66 + Math.sin(a) * 38,
      19, 13, i % 2 ? mane : maneLight, a);
  }
  disc(ctx, x + 34, baseY - 66, 40, maneLight);
  disc(ctx, x + 34, baseY - 66, 31, "#f2c46e");
  // Ears poking through.
  disc(ctx, x + 12, baseY - 92, 10, "#e8b25c");
  disc(ctx, x + 56, baseY - 92, 10, "#e8b25c");
  disc(ctx, x + 12, baseY - 92, 5.4, "#ffb8c9");
  disc(ctx, x + 56, baseY - 92, 5.4, "#ffb8c9");
  // Sleepy, contented face.
  ellipse(ctx, x + 34, baseY - 54, 17, 12, "#f7e3c2");
  ctx.strokeStyle = "#7a4a20";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(x + 21, baseY - 72, 6.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 47, baseY - 72, 6.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  polygon(ctx, [[x + 28, baseY - 62], [x + 40, baseY - 62], [x + 34, baseY - 54]], "#c96a5e");
  ctx.beginPath(); ctx.arc(x + 34, baseY - 52, 9, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  disc(ctx, x + 16, baseY - 58, 6, "rgba(255,150,110,0.55)");
  disc(ctx, x + 52, baseY - 58, 6, "rgba(255,150,110,0.55)");
  for (const side of [-1, 1]) {
    strokeLine(ctx, x + 34 + side * 14, baseY - 58, x + 34 + side * 30, baseY - 61,
      "rgba(122,74,32,0.7)", 2);
    strokeLine(ctx, x + 34 + side * 14, baseY - 53, x + 34 + side * 29, baseY - 50,
      "rgba(122,74,32,0.7)", 2);
  }
  // A crown, because he is the king.
  polygon(ctx, [[x + 16, baseY - 104], [x + 20, baseY - 124], [x + 28, baseY - 108],
    [x + 34, baseY - 128], [x + 40, baseY - 108], [x + 48, baseY - 124], [x + 52, baseY - 104]],
    "#ffc95e");
  disc(ctx, x + 34, baseY - 110, 4.4, "#e02e4e");
  disc(ctx, x + 22, baseY - 108, 3.4, "#63b8e0");
  disc(ctx, x + 46, baseY - 108, 3.4, "#57c86e");
  glow(ctx, x + 34, baseY - 112, 30, "#ffc95e", 0.45);
}

function paintMeerkat(ctx, x, baseY) {
  ellipse(ctx, x, baseY + 4, 34, 7, "rgba(120,70,30,0.45)");
  // Mound.
  ellipse(ctx, x, baseY, 40, 13, "#c98a4e");
  ellipse(ctx, x - 6, baseY - 4, 28, 9, "#dca868");
  // Upright sentry body.
  ellipse(ctx, x, baseY - 42, 19, 34, "#d8b078");
  ellipse(ctx, x, baseY - 34, 12, 24, "#f2e3c2");
  ctx.strokeStyle = "rgba(140,95,50,0.75)";
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(x, baseY - 58 + i * 13, 15 - i, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  // Little arms folded.
  ctx.strokeStyle = "#c9a05e";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 15, baseY - 58); ctx.quadraticCurveTo(x - 8, baseY - 40, x - 2, baseY - 36); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 15, baseY - 58); ctx.quadraticCurveTo(x + 8, baseY - 40, x + 2, baseY - 36); ctx.stroke();
  ellipse(ctx, x - 14, baseY - 6, 11, 6, "#d8b078", 0.3);
  ellipse(ctx, x + 14, baseY - 6, 11, 6, "#d8b078", -0.3);
  // Tail as a tripod.
  ctx.strokeStyle = "#c9a05e";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x - 14, baseY - 18);
  ctx.quadraticCurveTo(x - 36, baseY - 12, x - 40, baseY + 2);
  ctx.stroke();
  ellipse(ctx, x - 41, baseY + 3, 6, 9, "#7a5230", 0.5);
  // Head with dark eye patches.
  disc(ctx, x, baseY - 88, 18, "#e0bc84");
  disc(ctx, x - 15, baseY - 100, 7, "#d8b078");
  disc(ctx, x + 15, baseY - 100, 7, "#d8b078");
  ellipse(ctx, x - 8, baseY - 90, 7.6, 9, "#7a5230", 0.3);
  ellipse(ctx, x + 8, baseY - 90, 7.6, 9, "#7a5230", -0.3);
  disc(ctx, x - 8, baseY - 91, 3.4, "#241a42");
  disc(ctx, x + 8, baseY - 91, 3.4, "#241a42");
  disc(ctx, x - 6.8, baseY - 92.4, 1.3, "#ffffff");
  disc(ctx, x + 9.2, baseY - 92.4, 1.3, "#ffffff");
  ellipse(ctx, x, baseY - 78, 10, 7.6, "#f2e3c2");
  disc(ctx, x, baseY - 82, 3.6, "#4a2c16");
  ctx.strokeStyle = "rgba(122,74,32,0.85)";
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x, baseY - 78, 5.6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  disc(ctx, x - 14, baseY - 80, 4.6, "rgba(255,150,110,0.55)");
  disc(ctx, x + 14, baseY - 80, 4.6, "rgba(255,150,110,0.55)");
}

function paintJeep(ctx, twin) {
  const x = 540, baseY = 512;
  ellipse(ctx, x, baseY + 5, 62, 9, "rgba(120,70,30,0.5)");
  // Wheels.
  for (const wx of [-38, 36]) {
    disc(ctx, x + wx, baseY - 20, 21, "#2b2f42");
    disc(ctx, x + wx, baseY - 20, 12, "#5e6e8c");
    disc(ctx, x + wx, baseY - 20, 5, "#c8cede");
  }
  // Body.
  fillRoundRect(ctx, x - 58, baseY - 62, 116, 36, 10, "#5e7d3c");
  fillRoundRect(ctx, x - 58, baseY - 62, 116, 13, 6, "rgba(255,255,255,0.28)");
  // Open cab with roll bars.
  ctx.strokeStyle = "#3d5426";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 44, baseY - 60); ctx.lineTo(x - 38, baseY - 104); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 22, baseY - 60); ctx.lineTo(x + 16, baseY - 104); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 38, baseY - 104); ctx.lineTo(x + 16, baseY - 104); ctx.stroke();
  // Windscreen.
  polygon(ctx, [[x + 24, baseY - 62], [x + 18, baseY - 102], [x + 38, baseY - 102], [x + 48, baseY - 62]],
    "rgba(190,225,255,0.65)");
  // Driver with a safari hat.
  disc(ctx, x - 8, baseY - 88, 13, "#c98a5e");
  ellipse(ctx, x - 8, baseY - 96, 19, 5.4, "#d8b078");
  ctx.fillStyle = "#c9a05e";
  ctx.beginPath(); ctx.arc(x - 8, baseY - 97, 11, Math.PI, 0); ctx.closePath(); ctx.fill();
  disc(ctx, x - 3, baseY - 87, 2.2, "#241a42");
  disc(ctx, x + 2, baseY - 82, 3.4, "rgba(255,150,110,0.6)");
  fillRoundRect(ctx, x - 20, baseY - 76, 26, 20, 8, "#e8dcc8");
  // Steering wheel.
  ctx.strokeStyle = "#2b2f42";
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.arc(x + 14, baseY - 72, 11, 0, Math.PI * 2); ctx.stroke();
  // Headlamp, grille, spare tyre.
  disc(ctx, x + 56, baseY - 48, 8, "#ffe9a3");
  glow(ctx, x + 56, baseY - 48, 22, "#ffc95e", 0.55);
  ctx.fillStyle = "#3d5426";
  for (let i = 0; i < 3; i++) ctx.fillRect(x + 46, baseY - 38 + i * 7, 12, 4);
  disc(ctx, x - 62, baseY - 52, 16, "#2b2f42");
  disc(ctx, x - 62, baseY - 52, 9, "#5e6e8c");
  // Flag on the aerial (a difference: its colour).
  strokeLine(ctx, x - 50, baseY - 60, x - 56, baseY - 118, "#3a3f52", 3.6);
  polygon(ctx, [[x - 56, baseY - 118], [x - 24, baseY - 110], [x - 56, baseY - 100]],
    twin ? "#63b8e0" : "#e8544e");
  // Dust puffs behind.
  for (let i = 0; i < 4; i++) {
    ctx.globalAlpha = 0.4 - i * 0.08;
    disc(ctx, x - 76 - i * 17, baseY - 14 - i * 4, 11 + i * 4, "#e8c9a0");
  }
  ctx.globalAlpha = 1;
}
