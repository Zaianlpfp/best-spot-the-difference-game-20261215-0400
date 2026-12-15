// paint-observatory.js — Level 3: "The Observatory of Tiny Weather".
// On a hill above the clouds, a little observatory keeps pet weather:
// a rain cloud over one sprout, snow over one pine, sunshine over the
// greenhouse. Twin B changes ten details (an aurora ribbon, a star
// in the constellation, the telescope's aim, the owl's eyes, rain
// turning to snow, a greenhouse bloom, the firefly jar, the moon's
// horns, a tower window and one mushroom).

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, starField, sparkle, cloud, crescentMoon, windowPane,
  pineTree, finishPainting, hexWithAlpha,
} from "./paint-kit.js";

export function paintObservatory(ctx, variant) {
  const rand = seededRandom(424242);
  const twin = variant === "B";

  paintAuroraSky(ctx, rand, twin);
  paintConstellation(ctx, twin);
  paintFarHills(ctx, rand);
  paintObservatoryDome(ctx, twin);
  paintGreenhouse(ctx, twin);
  paintHillAndPath(ctx, rand, twin);
  paintTinyWeather(ctx, twin, rand);
  paintOwlAndJar(ctx, twin, rand);
  finishPainting(ctx, rand, "rgba(4,6,30,0.36)");
}

function paintAuroraSky(ctx, rand, twin) {
  verticalSky(ctx, [
    [0, "#070b2e"], [0.42, "#101a4a"], [0.74, "#1b2c5e"], [1, "#274a6e"],
  ]);
  starField(ctx, rand, 190, 330, "#ffffff", 1.8);
  // Aurora ribbons. Twin B loses the violet ribbon (a difference).
  auroraRibbon(ctx, 40, 96, 560, 44, "#3fe0b0", 0.20, 17);
  auroraRibbon(ctx, 90, 128, 540, 84, "#57c8ff", 0.15, 14);
  if (!twin) auroraRibbon(ctx, 150, 66, 500, 30, "#b07aff", 0.22, 13);
  // The moon is a difference: horns pointing right in A, flipped in B.
  crescentMoon(ctx, 74, 78, 24, "#ffeec2", twin);
  cloud(ctx, 150, 150, 0.62, "#2a3a72", 0.75);
  cloud(ctx, 470, 168, 0.55, "#243468", 0.7);
}

function auroraRibbon(ctx, x1, y1, x2, y2, colour, alpha, thickness) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    ctx.strokeStyle = hexWithAlpha(colour, alpha * (1 - t * 0.75));
    ctx.lineWidth = thickness * (1 - t * 0.55);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1 + i * 7);
    ctx.bezierCurveTo(
      x1 + (x2 - x1) * 0.3, y1 - 44 + i * 8,
      x1 + (x2 - x1) * 0.68, y2 + 52 + i * 6,
      x2, y2 + i * 7,
    );
    ctx.stroke();
  }
  ctx.restore();
}

function paintConstellation(ctx, twin) {
  // A little ladle of stars, top right. One star is missing in B.
  const stars = [
    [428, 62], [458, 84], [484, 76], [508, 98], [534, 92], [552, 116], [522, 128],
  ];
  ctx.strokeStyle = "rgba(190,220,255,0.5)";
  ctx.lineWidth = 1.4;
  ctx.setLineDash([4, 5]);
  ctx.beginPath();
  stars.forEach(([x, y], i) => {
    if (twin && i === 3) return;               // <- difference: the star
    if (i === 0 || (twin && i === 4)) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.setLineDash([]);
  stars.forEach(([x, y], i) => {
    if (twin && i === 3) return;
    glow(ctx, x, y, 13, "#cfe6ff", 0.55);
    sparkle(ctx, x, y, i === 3 ? 10 : 7.5, "#eaf4ff");
  });
}

function paintFarHills(ctx, rand) {
  polygon(ctx, [[0, 372], [0, 316], [90, 292], [190, 318], [280, 372]], "#16224e");
  polygon(ctx, [[600, 372], [600, 306], [512, 284], [424, 316], [360, 372]], "#141f4a");
  for (const [x, y, h] of [[36, 330, 62], [76, 342, 48], [556, 330, 66], [516, 344, 44]]) {
    pineTree(ctx, x, y, h, "#10203e", true);
  }
  // A sea of cloud below the hilltop.
  for (let i = 0; i < 9; i++) {
    cloud(ctx, 30 + i * 70 + (rand() - 0.5) * 22, 386 + (rand() - 0.5) * 14,
      0.85, "#8aa8d8", 0.30);
  }
}

function paintObservatoryDome(ctx, twin) {
  const cx = 238, baseY = 452;
  // Stone tower.
  const tower = ctx.createLinearGradient(cx - 78, 0, cx + 78, 0);
  tower.addColorStop(0, "#4a4470");
  tower.addColorStop(0.5, "#6e6494");
  tower.addColorStop(1, "#3e3862");
  ctx.fillStyle = tower;
  ctx.fillRect(cx - 76, 330, 152, baseY - 330);
  // Stone courses.
  ctx.strokeStyle = "rgba(24,18,54,0.35)";
  ctx.lineWidth = 1.6;
  for (let y = 352; y < baseY; y += 22) strokeLine(ctx, cx - 76, y, cx + 76, y, "rgba(24,18,54,0.35)", 1.6);
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i < 4; i++) {
      const x = cx - 58 + i * 38 + (row % 2) * 18;
      strokeLine(ctx, x, 330 + row * 22, x, 352 + row * 22, "rgba(24,18,54,0.3)", 1.4);
    }
  }
  // Arched door and warm windows.
  fillRoundRect(ctx, cx - 17, baseY - 58, 34, 58, 15, "#3a2648");
  fillRoundRect(ctx, cx - 13, baseY - 54, 26, 54, 12, "#54365e");
  disc(ctx, cx + 8, baseY - 28, 3, "#ffc95e");
  windowPane(ctx, cx - 58, 356, 15, 20, true);
  windowPane(ctx, cx + 44, 356, 15, 20, true);
  windowPane(ctx, cx - 58, 398, 15, 20, false);
  // One tower window is a difference: lit in A, dark in B.
  windowPane(ctx, cx + 44, 398, 15, 20, !twin);
  // Ivy climbing the tower wall.
  ctx.strokeStyle = "#1f5e46";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 72, baseY);
  ctx.bezierCurveTo(cx - 60, baseY - 44, cx - 76, baseY - 74, cx - 64, baseY - 108);
  ctx.stroke();
  for (const [lx, ly] of [[-70, -18], [-62, -42], [-72, -66], [-64, -92], [-58, -112]]) {
    ellipse(ctx, cx + lx, baseY + ly, 7, 4.6, "#2a7d5a", 0.6);
  }

  // The dome, with its shutter slit open to the sky.
  const domeGrad = ctx.createLinearGradient(cx - 92, 0, cx + 92, 0);
  domeGrad.addColorStop(0, "#5e7d9e");
  domeGrad.addColorStop(0.45, "#a8c4dc");
  domeGrad.addColorStop(1, "#4a688c");
  ctx.fillStyle = domeGrad;
  ctx.beginPath();
  ctx.arc(cx, 332, 92, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(30,44,80,0.5)";
  ctx.lineWidth = 2;
  for (const t of [-0.66, -0.33, 0.33, 0.66]) {
    ctx.beginPath();
    ctx.ellipse(cx, 332, Math.abs(92 * t) + 4, 92, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.ellipse(cx, 332, 92, 34, 0, Math.PI, Math.PI * 2);
  ctx.stroke();
  fillRoundRect(ctx, cx - 98, 326, 196, 12, 5, "#33486e");
  // Open slit: a dark wedge from crown to rim.
  polygon(ctx, [[cx + 6, 242], [cx + 40, 248], [cx + 58, 330], [cx + 18, 330]], "#0d1436");

  // The telescope (a difference: aimed high in A, lowered in B).
  ctx.save();
  ctx.translate(cx + 30, 306);
  ctx.rotate(twin ? -0.38 : -0.78);
  const tube = ctx.createLinearGradient(0, -13, 0, 13);
  tube.addColorStop(0, "#e8c88a");
  tube.addColorStop(0.5, "#b8863c");
  tube.addColorStop(1, "#8a5f28");
  ctx.fillStyle = tube;
  fillRoundRect(ctx, -16, -12, 104, 24, 9, tube);
  fillRoundRect(ctx, 74, -15, 18, 30, 6, "#6e4a20");
  disc(ctx, 92, 0, 10, "#bfe6ff");
  disc(ctx, 92, 0, 6, "#5e9ed8");
  fillRoundRect(ctx, -30, -6, 16, 12, 4, "#54365e");
  ctx.restore();
  if (!twin) sparkle(ctx, cx + 108, 232, 9, "#ffe9a3");
  // Mount and a hanging lantern by the door.
  polygon(ctx, [[cx + 18, 318], [cx + 44, 318], [cx + 31, 336]], "#33486e");
  strokeLine(ctx, cx - 34, baseY - 66, cx - 34, baseY - 52, "#241a42", 2.4);
  glow(ctx, cx - 34, baseY - 44, 20, "#ffc95e", 0.6);
  fillRoundRect(ctx, cx - 40, baseY - 52, 12, 15, 3, "#ffc95e");
}

function paintGreenhouse(ctx, twin) {
  const x = 424, baseY = 452, w = 140;
  // Glass house: arched roof, mullions, warm light inside.
  glow(ctx, x + w / 2, baseY - 52, 96, "#ffb36b", 0.30);
  ctx.fillStyle = "rgba(150,210,220,0.20)";
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.lineTo(x, baseY - 58);
  ctx.arc(x + w / 2, baseY - 58, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,190,110,0.16)";
  ctx.fillRect(x + 4, baseY - 96, w - 8, 96);
  // Plants inside: shelves of pots and one tall sunflower.
  ctx.fillStyle = "#3a2c50";
  ctx.fillRect(x + 10, baseY - 34, w - 20, 5);
  for (let i = 0; i < 5; i++) {
    const px = x + 24 + i * 24;
    polygon(ctx, [[px - 8, baseY - 34], [px + 8, baseY - 34], [px + 5, baseY - 48], [px - 5, baseY - 48]], "#a8543c");
    ellipse(ctx, px, baseY - 56, 10, 7, "#2a8a5e");
    ellipse(ctx, px - 6, baseY - 50, 7, 5, "#35a86e", -0.5);
    ellipse(ctx, px + 6, baseY - 50, 7, 5, "#1f7d52", 0.5);
  }
  strokeLine(ctx, x + 116, baseY, x + 116, baseY - 84, "#2a7d52", 4);
  ellipse(ctx, x + 104, baseY - 52, 11, 5.5, "#35a86e", -0.6);
  ellipse(ctx, x + 128, baseY - 66, 11, 5.5, "#2a8a5e", 0.6);
  // The tall bloom (a difference: a sunflower in A, a violet
  // moonflower in B).
  const bloom = twin ? "#b07aff" : "#ffc93c";
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    ellipse(ctx, x + 116 + Math.cos(a) * 13, baseY - 96 + Math.sin(a) * 13,
      8, 4.6, bloom, a);
  }
  disc(ctx, x + 116, baseY - 96, 9, twin ? "#5e3a8a" : "#8a5a28");
  disc(ctx, x + 116, baseY - 96, 4.5, twin ? "#e8d8ff" : "#6e441e");
  // Frame over the glass.
  ctx.strokeStyle = "#cfe6ee";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.lineTo(x, baseY - 58);
  ctx.arc(x + w / 2, baseY - 58, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, baseY);
  ctx.stroke();
  for (const t of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x + w / 2, baseY - 58, Math.abs((w / 2) * t) + 3, w / 2, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  strokeLine(ctx, x, baseY - 58, x + w, baseY - 58, "#cfe6ee", 2.6);
  for (let i = 1; i < 5; i++) {
    strokeLine(ctx, x + (w / 5) * i, baseY - 58, x + (w / 5) * i, baseY, "rgba(207,230,238,0.7)", 2);
  }
  fillRoundRect(ctx, x + w / 2 - 13, baseY - 44, 26, 44, 10, "rgba(70,50,90,0.85)");
  disc(ctx, x + w / 2 + 7, baseY - 22, 2.6, "#ffc95e");
}

function paintHillAndPath(ctx, rand, twin) {
  const hill = ctx.createLinearGradient(0, 420, 0, 540);
  hill.addColorStop(0, "#1f4a52");
  hill.addColorStop(0.5, "#173a46");
  hill.addColorStop(1, "#0e2836");
  ctx.fillStyle = hill;
  ctx.beginPath();
  ctx.moveTo(0, 452);
  ctx.quadraticCurveTo(180, 418, 330, 442);
  ctx.quadraticCurveTo(480, 462, 600, 444);
  ctx.lineTo(600, 540);
  ctx.lineTo(0, 540);
  ctx.closePath();
  ctx.fill();
  // Winding path of stepping stones from the door.
  const stones = [[238, 462], [262, 480], [246, 498], [278, 514], [316, 526]];
  for (const [x, y] of stones) {
    ellipse(ctx, x, y, 21, 7, "#5e6e8c");
    ellipse(ctx, x - 3, y - 2, 15, 4.6, "#7d8fb0");
  }
  // Grass tufts, tiny flowers and mushrooms.
  for (let i = 0; i < 90; i++) {
    const x = rand() * 600, y = 448 + rand() * 86;
    ctx.strokeStyle = `rgba(90,200,160,${0.35 + rand() * 0.4})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 3, y - 8, x - 6, y - 11);
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 1, y - 9, x + 2, y - 13);
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 4, y - 7, x + 7, y - 10);
    ctx.stroke();
    if (rand() > 0.82) disc(ctx, x + 4, y - 12, 2.6, ["#ff8ab0", "#ffc95e", "#c8a8ff"][i % 3]);
  }
  // The big mushroom is a difference: red cap in A, violet in B.
  for (const [x, y, s] of [[88, 500, 1.25], [112, 510, 0.8], [520, 496, 0.95]]) {
    ctx.fillStyle = "#e8dcc4";
    ctx.fillRect(x - 3 * s, y - 8 * s, 6 * s, 9 * s);
    ctx.fillStyle = twin && x === 88 ? "#9a5fd0" : "#d8544e";
    ctx.beginPath();
    ctx.arc(x, y - 8 * s, 10 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    disc(ctx, x - 4 * s, y - 13 * s, 1.8 * s, "#fff3e0");
    disc(ctx, x + 3 * s, y - 15 * s, 1.5 * s, "#fff3e0");
  }
  // Picket fence along the left slope.
  ctx.fillStyle = "#8a9cba";
  for (let i = 0; i < 6; i++) {
    const x = 16 + i * 22, y = 468 - i * 3;
    polygon(ctx, [[x, y], [x + 7, y], [x + 7, y - 26], [x + 3.5, y - 32], [x, y - 26]], "#8a9cba");
  }
  strokeLine(ctx, 12, 452, 140, 436, "#6e82a4", 3.4);
}

function paintTinyWeather(ctx, twin, rand) {
  // Pet rain cloud over a sprout (a difference: rain in A, snow in B).
  const cx = 96, cy = 398;
  glow(ctx, cx, cy, 52, "#7ab8e0", 0.30);
  cloud(ctx, cx, cy, 0.78, "#a8c4e4", 0.96);
  cloud(ctx, cx - 4, cy - 8, 0.6, "#cfe2f6", 0.95);
  disc(ctx, cx - 12, cy + 2, 2.6, "#33486e");
  disc(ctx, cx + 10, cy + 2, 2.6, "#33486e");
  ctx.strokeStyle = "#33486e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx - 1, cy + 6, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  if (twin) {
    for (let i = 0; i < 14; i++) {
      const x = cx - 34 + rand() * 68, y = cy + 24 + rand() * 34;
      sparkle(ctx, x, y, 4.4, "#ffffff");
    }
  } else {
    ctx.strokeStyle = "rgba(140,205,255,0.9)";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    for (let i = 0; i < 11; i++) {
      const x = cx - 34 + i * 7 + (i % 2) * 3;
      const y = cy + 24 + (i % 3) * 9;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 4, y + 13);
      ctx.stroke();
    }
  }
  // The sprout being watered.
  ellipse(ctx, cx, cy + 76, 26, 6, "#0c2230");
  strokeLine(ctx, cx, cy + 74, cx, cy + 54, "#35a86e", 3.6);
  ellipse(ctx, cx - 10, cy + 52, 11, 5.5, "#3fc47e", -0.6);
  ellipse(ctx, cx + 10, cy + 50, 11, 5.5, "#2a9d63", 0.6);
  disc(ctx, cx, cy + 44, 5, "#ff8ab0");

  // Pet snow cloud over the right-hand pine (same in both twins).
  pineTree(ctx, 560, 470, 104, "#14463c", true);
  cloud(ctx, 552, 344, 0.58, "#d8e6f6", 0.92);
  for (let i = 0; i < 10; i++) {
    sparkle(ctx, 524 + rand() * 52, 362 + rand() * 30, 3.8, "#ffffff");
  }
  // A pocket of sunshine over the flower bed by the greenhouse.
  glow(ctx, 404, 402, 44, "#ffc95e", 0.45);
  disc(ctx, 404, 402, 15, "#ffd98a");
  ctx.strokeStyle = "#ffb340";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    ctx.beginPath();
    ctx.moveTo(404 + Math.cos(a) * 20, 402 + Math.sin(a) * 20);
    ctx.lineTo(404 + Math.cos(a) * 27, 402 + Math.sin(a) * 27);
    ctx.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const x = 372 + rand() * 64, y = 462 + rand() * 22;
    strokeLine(ctx, x, y + 12, x, y, "#2a8a5e", 2.2);
    disc(ctx, x, y - 2, 4.6, ["#ff8ab0", "#ffc95e", "#ff8a7a"][i % 3]);
    disc(ctx, x, y - 2, 1.9, "#fff3cf");
  }
}

function paintOwlAndJar(ctx, twin, rand) {
  // Owl on a branch (a difference: wide awake in A, asleep in B).
  const ox = 128, oy = 300;
  ctx.strokeStyle = "#3a2c50";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(52, oy + 34);
  ctx.quadraticCurveTo(110, oy + 22, 176, oy + 30);
  ctx.stroke();
  for (const [lx, ly] of [[66, 22], [92, 14], [158, 18], [176, 26]]) {
    ellipse(ctx, lx + 20, oy + ly, 11, 5.5, "#1f5e46", 0.5);
  }
  ellipse(ctx, ox, oy, 21, 27, "#7a5a8c");
  ellipse(ctx, ox, oy + 9, 14, 17, "#c8b0dc");
  polygon(ctx, [[ox - 18, oy - 20], [ox - 6, oy - 22], [ox - 16, oy - 34]], "#7a5a8c");
  polygon(ctx, [[ox + 18, oy - 20], [ox + 6, oy - 22], [ox + 16, oy - 34]], "#7a5a8c");
  ellipse(ctx, ox - 20, oy + 4, 7, 16, "#64487a", 0.25);
  ellipse(ctx, ox + 20, oy + 4, 7, 16, "#64487a", -0.25);
  if (twin) {
    ctx.strokeStyle = "#2c1e44";
    ctx.lineWidth = 2.8;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(ox + s * 8.5, oy - 13, 5.5, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }
    ctx.fillStyle = "#cfe6ff";
    ctx.font = "bold 15px Georgia, serif";
    ctx.fillText("z", ox + 24, oy - 30);
    ctx.font = "bold 11px Georgia, serif";
    ctx.fillText("z", ox + 34, oy - 42);
  } else {
    disc(ctx, ox - 8.5, oy - 13, 7, "#fff3e0");
    disc(ctx, ox + 8.5, oy - 13, 7, "#fff3e0");
    disc(ctx, ox - 8.5, oy - 13, 3.6, "#241a42");
    disc(ctx, ox + 8.5, oy - 13, 3.6, "#241a42");
    disc(ctx, ox - 7, oy - 15, 1.4, "#ffffff");
    disc(ctx, ox + 10, oy - 15, 1.4, "#ffffff");
  }
  polygon(ctx, [[ox - 4, oy - 5], [ox + 4, oy - 5], [ox, oy + 1]], "#f2a541");
  strokeLine(ctx, ox - 8, oy + 27, ox - 8, oy + 32, "#f2a541", 3);
  strokeLine(ctx, ox + 8, oy + 27, ox + 8, oy + 32, "#f2a541", 3);

  // Firefly jar by the path (a difference: glowing in A, empty in B).
  const jx = 352, jy = 486;
  ellipse(ctx, jx, jy + 24, 20, 5, "rgba(0,0,0,0.4)");
  if (!twin) glow(ctx, jx, jy, 40, "#ffe98a", 0.55);
  fillRoundRect(ctx, jx - 15, jy - 20, 30, 42, 8, "rgba(190,225,255,0.20)");
  ctx.strokeStyle = "rgba(220,240,255,0.75)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(jx - 15, jy - 20, 30, 42, 8);
  ctx.stroke();
  fillRoundRect(ctx, jx - 11, jy - 27, 22, 8, 3, "#b8863c");
  if (!twin) {
    for (const [fx, fy] of [[-7, -8], [6, -14], [0, 2], [-6, 12], [8, 10]]) {
      glow(ctx, jx + fx, jy + fy, 9, "#ffe98a", 0.8);
      disc(ctx, jx + fx, jy + fy, 2.6, "#fff6b0");
    }
  }
  // Loose fireflies over the hill (same in both).
  for (let i = 0; i < 18; i++) {
    ctx.globalAlpha = 0.3 + rand() * 0.6;
    disc(ctx, 30 + rand() * 540, 420 + rand() * 100, 1.8, "#ffe98a");
  }
  ctx.globalAlpha = 1;
}
