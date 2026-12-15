// paint-harbour.js — Level 1: "Dawn at Gullhaven".
// A sunrise harbour: striped lighthouse, sailboats, a row of waking
// houses and a cat supervising the pier. Painted twice; twin B quietly
// changes ten details (lamp colour, sail emblem, one gull, one lit
// window, the mast pennant, a buoy, the cat, the chimney smoke, one
// porthole and a bunting flag).

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, starField, sparkle, cloud, gull, bunting, windowPane,
  sittingCat, waterShimmer, finishPainting, hexWithAlpha,
} from "./paint-kit.js";

const HORIZON = 332;

export function paintHarbour(ctx, variant) {
  const rand = seededRandom(20261215);
  const twin = variant === "B";

  paintDawnSky(ctx, rand);
  paintDistantHeadland(ctx);
  paintSea(ctx, rand);
  paintShoreHouses(ctx, twin);
  paintLighthouse(ctx, twin);
  paintSailboat(ctx, twin);
  paintSmallBoats(ctx, twin);
  paintPier(ctx, rand, twin);
  paintSkyDetails(ctx, twin);
  finishPainting(ctx, rand, "rgba(24,8,40,0.26)");
}

function paintDawnSky(ctx, rand) {
  verticalSky(ctx, [
    [0, "#2c2763"], [0.34, "#6d4479"], [0.58, "#c85a63"],
    [0.78, "#f08a5c"], [1, "#ffc06e"],
  ], 600, HORIZON + 2);
  starField(ctx, rand, 46, 120, "#ffe9c9", 1.3);
  // The sun, just clearing the water.
  glow(ctx, 396, HORIZON - 6, 150, "#ffb36b", 0.75);
  disc(ctx, 396, HORIZON - 4, 37, "#ffd98a");
  disc(ctx, 396, HORIZON - 4, 30, "#ffe9b0");
  // Layered dawn clouds, lit from underneath.
  cloud(ctx, 150, 74, 1.05, "#57407e", 0.85);
  cloud(ctx, 158, 82, 0.95, "#e88a72", 0.55);
  cloud(ctx, 452, 58, 0.9, "#4c3973", 0.85);
  cloud(ctx, 458, 66, 0.8, "#f09a76", 0.5);
  cloud(ctx, 300, 128, 0.72, "#8a5583", 0.7);
  cloud(ctx, 96, 168, 0.6, "#a85f7d", 0.6);
  cloud(ctx, 520, 150, 0.66, "#9c5a7c", 0.6);
  cloud(ctx, 238, 196, 0.5, "#d97a6b", 0.5);
}

function paintDistantHeadland(ctx) {
  polygon(ctx, [[0, HORIZON], [0, 292], [70, 272], [150, 288], [226, HORIZON]], "#4a3568");
  polygon(ctx, [[600, HORIZON], [600, 300], [540, 284], [470, 300], [430, HORIZON]], "#513a6e");
  // Tiny far-off sails on the horizon line.
  for (const [x, s] of [[268, 1], [318, 0.7], [352, 0.85]]) {
    polygon(ctx, [[x, HORIZON - 2], [x, HORIZON - 16 * s], [x + 11 * s, HORIZON - 2]], "rgba(255,236,205,0.85)");
    polygon(ctx, [[x - 2, HORIZON - 2], [x - 2, HORIZON - 11 * s], [x - 9 * s, HORIZON - 2]], "rgba(255,214,170,0.7)");
  }
}

function paintSea(ctx, rand) {
  const grad = ctx.createLinearGradient(0, HORIZON, 0, 540);
  grad.addColorStop(0, "#e88a5e");
  grad.addColorStop(0.22, "#9c5a74");
  grad.addColorStop(0.55, "#3d4a7d");
  grad.addColorStop(1, "#1d2c56");
  ctx.fillStyle = grad;
  ctx.fillRect(0, HORIZON, 600, 540 - HORIZON);
  // Sun glitter path.
  const glitter = ctx.createLinearGradient(0, HORIZON, 0, 520);
  glitter.addColorStop(0, "rgba(255,205,120,0.55)");
  glitter.addColorStop(1, "rgba(255,170,90,0)");
  ctx.fillStyle = glitter;
  polygon(ctx, [[368, HORIZON], [424, HORIZON], [478, 520], [318, 520]], glitter);
  waterShimmer(ctx, rand, HORIZON, 512, 396, ["#ffd98a", "#a8c4e8"]);
}

function paintShoreHouses(ctx, twin) {
  // Rocky shore the houses stand on.
  polygon(ctx, [[414, 356], [452, 322], [600, 322], [600, 372], [470, 376], [424, 368]], "#33264f");
  const houses = [
    { x: 438, y: 262, w: 46, h: 62, wall: "#e8e3d8", roof: "#b84a52" },
    { x: 488, y: 244, w: 52, h: 80, wall: "#f2c879", roof: "#7a3b5e" },
    { x: 544, y: 268, w: 48, h: 56, wall: "#a8c8c0", roof: "#8a4a3a" },
  ];
  for (const house of houses) {
    ctx.fillStyle = house.wall;
    ctx.fillRect(house.x, house.y, house.w, house.h);
    polygon(ctx, [
      [house.x - 5, house.y + 2], [house.x + house.w + 5, house.y + 2],
      [house.x + house.w / 2, house.y - 26],
    ], house.roof);
    // Chimney on the middle house. Its lazy curl of smoke is a
    // difference: curling in A, gone in B (the fire went out).
    if (house.x === 488) {
      ctx.fillStyle = "#6e4a52";
      ctx.fillRect(house.x + 34, house.y - 34, 9, 18);
      if (!twin) {
        ctx.strokeStyle = "rgba(255,240,225,0.85)";
        ctx.lineWidth = 4.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(house.x + 38, house.y - 38);
        ctx.bezierCurveTo(house.x + 28, house.y - 54, house.x + 50, house.y - 60, house.x + 42, house.y - 78);
        ctx.stroke();
        disc(ctx, house.x + 43, house.y - 84, 6.4, "rgba(255,240,225,0.6)");
        disc(ctx, house.x + 50, house.y - 94, 4.6, "rgba(255,240,225,0.45)");
      }
    }
  }
  // Windows: most are waking up. One (the difference) is lit only in A.
  windowPane(ctx, 450, 280, 11, 14, true);
  windowPane(ctx, 466, 280, 11, 14, false);
  windowPane(ctx, 450, 304, 11, 14, false);
  windowPane(ctx, 500, 262, 12, 15, true);
  windowPane(ctx, 506, 288, 13, 16, !twin);          // <- difference: lit window
  windowPane(ctx, 522, 262, 11, 14, true);
  windowPane(ctx, 556, 284, 11, 14, true);
  windowPane(ctx, 572, 284, 11, 14, false);
  windowPane(ctx, 562, 304, 12, 15, true);
  // Doors and a striped awning over the fish shop.
  fillRoundRect(ctx, 458, 306, 13, 18, 5, "#5e3a4a");
  fillRoundRect(ctx, 500, 306, 14, 18, 5, "#4a3a6e");
  for (let i = 0; i < 5; i++) {
    polygon(ctx, [
      [546 + i * 10, 302], [556 + i * 10, 302],
      [559 + i * 10, 312], [543 + i * 10, 312],
    ], i % 2 ? "#f2e8d8" : "#c85a5e");
  }
}

function paintLighthouse(ctx, twin) {
  // Rocky point.
  polygon(ctx, [[6, 392], [30, 348], [78, 336], [128, 352], [142, 392], [96, 404], [34, 402]], "#2e2450");
  polygon(ctx, [[30, 348], [78, 336], [96, 356], [52, 364]], "#453468");
  ellipse(ctx, 70, 398, 66, 9, "rgba(255,205,150,0.20)");

  // Tapered tower with coral stripes.
  const tower = [[52, 344], [60, 150], [96, 150], [104, 344]];
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(tower[0][0], tower[0][1]);
  for (const [x, y] of tower.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = "#f6ecd9";
  ctx.fillRect(46, 146, 64, 202);
  ctx.fillStyle = "#d8544e";
  for (const y of [178, 224, 270, 316]) ctx.fillRect(46, y, 64, 24);
  const shade = ctx.createLinearGradient(52, 0, 104, 0);
  shade.addColorStop(0, "rgba(40,20,70,0.28)");
  shade.addColorStop(0.45, "rgba(40,20,70,0)");
  shade.addColorStop(1, "rgba(255,190,120,0.30)");
  ctx.fillStyle = shade;
  ctx.fillRect(46, 146, 64, 202);
  ctx.restore();
  windowPane(ctx, 72, 238, 11, 15, true);
  windowPane(ctx, 73, 292, 11, 15, false);
  fillRoundRect(ctx, 70, 318, 15, 26, 6, "#4a2c44");

  // Gallery, lamp room and cap. The lamp colour is a difference:
  // warm amber in A, sea-glass green in B.
  fillRoundRect(ctx, 52, 140, 52, 9, 3, "#33264f");
  for (let i = 0; i < 7; i++) strokeLine(ctx, 56 + i * 7.4, 140, 56 + i * 7.4, 130, "#33264f", 2);
  strokeLine(ctx, 54, 130, 102, 130, "#33264f", 2.4);
  const lamp = twin ? "#63e0b8" : "#ffc95e";
  glow(ctx, 78, 116, 52, lamp, 0.65);
  // Light beam sweeping out to sea.
  const beam = ctx.createLinearGradient(78, 116, 300, 190);
  beam.addColorStop(0, hexWithAlpha(lamp, 0.34));
  beam.addColorStop(1, hexWithAlpha(lamp, 0));
  polygon(ctx, [[84, 108], [308, 168], [300, 212], [84, 126]], beam);
  fillRoundRect(ctx, 63, 100, 30, 32, 4, "#2b2140");
  fillRoundRect(ctx, 67, 104, 22, 24, 3, lamp);
  disc(ctx, 78, 116, 6.5, "#fff8e0");
  polygon(ctx, [[58, 102], [98, 102], [78, 80]], "#b84a52");
  disc(ctx, 78, 78, 4, "#33264f");
}

function paintSailboat(ctx, twin) {
  const mastX = 232, deckY = 392;
  // Reflection.
  ellipse(ctx, 232, 428, 74, 10, "rgba(20,24,64,0.35)");
  ellipse(ctx, 232, 424, 52, 6, "rgba(255,205,150,0.22)");

  // Main sail (cream) with a coral foot stripe; twin A carries a
  // painted sun emblem, twin B's sail is plain.
  polygon(ctx, [[mastX + 4, 196], [mastX + 4, deckY - 14], [mastX + 78, deckY - 14]], "#f8efdc");
  polygon(ctx, [[mastX + 4, deckY - 34], [mastX + 4, deckY - 14], [mastX + 78, deckY - 14]], "#e2705e");
  ctx.strokeStyle = "rgba(150,110,90,0.45)";
  ctx.lineWidth = 1.4;
  for (const t of [0.3, 0.55, 0.8]) {
    ctx.beginPath();
    ctx.moveTo(mastX + 4, 196 + (deckY - 210) * t);
    ctx.lineTo(mastX + 4 + 74 * t, deckY - 14);
    ctx.stroke();
  }
  if (!twin) {
    const ex = mastX + 30, ey = 300;
    glow(ctx, ex, ey, 26, "#ffb340", 0.5);
    disc(ctx, ex, ey, 13, "#f2a541");
    disc(ctx, ex, ey, 9, "#ffc95e");
    ctx.strokeStyle = "#e2705e";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(ex + Math.cos(a) * 16, ey + Math.sin(a) * 16);
      ctx.lineTo(ex + Math.cos(a) * 21, ey + Math.sin(a) * 21);
      ctx.stroke();
    }
  }
  // Jib sail on the other side of the mast.
  polygon(ctx, [[mastX - 4, 214], [mastX - 4, deckY - 14], [mastX - 58, deckY - 14]], "#f2dfc4");
  polygon(ctx, [[mastX - 4, deckY - 30], [mastX - 4, deckY - 14], [mastX - 58, deckY - 14]], "#4a7d8c");

  // Mast, rigging and the pennant (a difference: coral in A, teal in B).
  strokeLine(ctx, mastX, 182, mastX, deckY, "#4a3220", 4.4);
  strokeLine(ctx, mastX, 196, mastX + 80, deckY - 8, "rgba(40,30,60,0.65)", 1.4);
  strokeLine(ctx, mastX, 214, mastX - 62, deckY - 8, "rgba(40,30,60,0.65)", 1.4);
  polygon(ctx, [[mastX, 182], [mastX + 34, 190], [mastX, 199]], twin ? "#2a9d8f" : "#e8544e");
  disc(ctx, mastX, 180, 4, "#ffb340");

  // Hull with portholes and a name board.
  polygon(ctx, [
    [mastX - 76, deckY], [mastX + 88, deckY], [mastX + 64, deckY + 30],
    [mastX - 48, deckY + 30],
  ], "#7a3b4e");
  polygon(ctx, [[mastX - 76, deckY], [mastX + 88, deckY], [mastX + 84, deckY + 9], [mastX - 70, deckY + 9]], "#a8505e");
  for (let i = 0; i < 4; i++) {
    // One porthole is a difference: glowing in A, dark in B.
    const lit = !(twin && i === 2);
    if (lit) glow(ctx, mastX - 38 + i * 30, deckY + 18, 13, "#ffd98a", 0.5);
    disc(ctx, mastX - 38 + i * 30, deckY + 18, 6.4, lit ? "#ffd98a" : "#2c2c4e");
    disc(ctx, mastX - 38 + i * 30, deckY + 18, 3.8, lit ? "#8a5a28" : "#171238");
  }
  fillRoundRect(ctx, mastX - 16, deckY - 16, 34, 15, 3, "#5e3a4a");
  windowPane(ctx, mastX - 10, deckY - 13, 9, 9, true);
  windowPane(ctx, mastX + 4, deckY - 13, 9, 9, true);
  // A lantern swinging at the stern.
  strokeLine(ctx, mastX - 70, deckY - 2, mastX - 70, deckY - 20, "#4a3220", 2.4);
  glow(ctx, mastX - 70, deckY - 26, 17, "#ffc95e", 0.6);
  fillRoundRect(ctx, mastX - 75, deckY - 33, 10, 13, 3, "#ffc95e");
}

function paintSmallBoats(ctx, twin) {
  // Fishing boat with a lantern, right of centre.
  ellipse(ctx, 462, 446, 56, 8, "rgba(20,24,64,0.35)");
  polygon(ctx, [[416, 424], [508, 424], [490, 446], [432, 446]], "#2e5e6e");
  polygon(ctx, [[416, 424], [508, 424], [504, 432], [420, 432]], "#3d7d8c");
  strokeLine(ctx, 462, 424, 462, 372, "#4a3220", 3.4);
  polygon(ctx, [[466, 378], [466, 420], [496, 420]], "#f2e3c8");
  glow(ctx, 440, 410, 16, "#ffc95e", 0.6);
  fillRoundRect(ctx, 435, 403, 10, 13, 3, "#ffc95e");
  // Crates and a coiled rope in the boat.
  fillRoundRect(ctx, 476, 410, 16, 14, 2, "#a8743c");
  ctx.strokeStyle = "#d8b078";
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(452, 418, 7, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(452, 418, 3.6, 0, Math.PI * 2); ctx.stroke();

  // The buoy (a difference: present in A, gone in B).
  if (!twin) {
    ellipse(ctx, 390, 458, 24, 5, "rgba(20,24,64,0.3)");
    polygon(ctx, [[378, 456], [402, 456], [396, 430], [384, 430]], "#d8544e");
    polygon(ctx, [[381, 444], [399, 444], [397, 436], [383, 436]], "#f6ecd9");
    disc(ctx, 390, 426, 5, "#ffc95e");
    glow(ctx, 390, 426, 15, "#ffc95e", 0.55);
    ctx.strokeStyle = "rgba(200,225,255,0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(390, 458, 26, 5.5, 0, 0, Math.PI * 2); ctx.stroke();
  }

  // Rowboat tied up in the near corner.
  polygon(ctx, [[492, 498], [584, 498], [564, 522], [510, 522]], "#6e4a3a");
  polygon(ctx, [[492, 498], [584, 498], [580, 506], [496, 506]], "#8a5f47");
  strokeLine(ctx, 516, 502, 556, 486, "#a8743c", 4);
  ellipse(ctx, 540, 512, 16, 4, "#5e3a2c");
}

function paintPier(ctx, rand, twin) {
  // Foreground boardwalk across the bottom.
  const grad = ctx.createLinearGradient(0, 472, 0, 540);
  grad.addColorStop(0, "#4a3560");
  grad.addColorStop(1, "#241a42");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 472, 600, 68);
  ctx.fillStyle = "rgba(255,190,130,0.16)";
  ctx.fillRect(0, 472, 600, 4);
  for (let x = 8; x < 600; x += 34) {
    strokeLine(ctx, x, 476, x - 6, 540, "rgba(12,8,34,0.55)", 2.4);
  }
  for (const x of [40, 190, 330, 470]) {
    ctx.fillStyle = "#33264f";
    ctx.fillRect(x, 452, 10, 26);
    disc(ctx, x + 5, 452, 6, "#453468");
  }
  // Lamp posts with warm globes.
  for (const x of [176, 404]) {
    strokeLine(ctx, x, 472, x, 408, "#241a42", 4.4);
    glow(ctx, x, 400, 30, "#ffc95e", 0.65);
    disc(ctx, x, 400, 8, "#ffe9a3");
    polygon(ctx, [[x - 11, 396], [x + 11, 396], [x, 384]], "#33264f");
  }
  // Bunting between the lamp posts. One flag is a difference:
  // sea-green in A, pink in B.
  bunting(ctx, 176, 414, 404, 414, 26, 9,
    ["#e8544e", "#ffc95e", "#2a9d8f", "#f2e8d8", "#7a5ea8"],
    twin ? { 7: "#ff8ab0" } : null);

  // Crates, barrels and a lobster pot waiting for the boats.
  fillRoundRect(ctx, 252, 440, 34, 32, 3, "#a8743c");
  strokeLine(ctx, 252, 440, 286, 472, "#7a5228", 3);
  strokeLine(ctx, 286, 440, 252, 472, "#7a5228", 3);
  fillRoundRect(ctx, 262, 414, 28, 26, 3, "#bf8a4a");
  strokeLine(ctx, 262, 414, 290, 440, "#8a5f2c", 2.6);
  for (const bx of [306, 330]) {
    fillRoundRect(ctx, bx, 438, 21, 34, 7, "#7a4a52");
    ctx.fillStyle = "#5e3a44";
    ctx.fillRect(bx, 446, 21, 4);
    ctx.fillRect(bx, 460, 21, 4);
  }
  // Coiled rope and a bucket.
  ctx.strokeStyle = "#d8b078";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(452, 486, 17, 6, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(452, 483, 11, 4.4, 0, 0, Math.PI * 2); ctx.stroke();
  polygon(ctx, [[96, 486], [116, 486], [112, 506], [100, 506]], "#3d7d8c");
  ellipse(ctx, 106, 486, 10, 3, "#a8d8e0");

  // The harbour cat (a difference: supervising in A, elsewhere in B).
  if (!twin) {
    ellipse(ctx, 140, 508, 20, 4.5, "rgba(0,0,0,0.35)");
    sittingCat(ctx, 140, 492, 1.05, "#1d1838", false);
    disc(ctx, 136.5, 474, 1.7, "#ffc95e");
    disc(ctx, 143.5, 474, 1.7, "#ffc95e");
  }
  // Scattered sparkle on the boards.
  for (let i = 0; i < 22; i++) {
    ctx.globalAlpha = 0.12 + rand() * 0.25;
    disc(ctx, rand() * 600, 478 + rand() * 56, 1.4, "#ffd98a");
  }
  ctx.globalAlpha = 1;
}

function paintSkyDetails(ctx, twin) {
  // Gulls wheeling over the water. One gull (a difference) is missing
  // from the flock in twin B.
  gull(ctx, 286, 84, 13, "#33264f");
  gull(ctx, 330, 64, 10, "#453468", 0.4);
  if (!twin) gull(ctx, 362, 104, 12, "#33264f", 0.7);   // <- difference: the gull
  gull(ctx, 150, 120, 9, "#4a3568", 0.45);
  gull(ctx, 498, 104, 11, "#3a2c5e", 0.6);
  gull(ctx, 536, 136, 8, "#4a3568", 0.4);
  gull(ctx, 208, 150, 8, "#5e4470", 0.5);
  sparkle(ctx, 120, 52, 7, "#ffe9c9");
  sparkle(ctx, 540, 44, 6, "#ffe9c9");
  sparkle(ctx, 420, 96, 5, "#fff3cf");
}
