// paint-venice.js — Level 10: "Venice at Dusk".
// A canal between tall painted houses: arched bridge, gondola,
// laundry overhead and lamplight on the water. Twin B changes ten
// details (the moon's horns, a laundry shirt, the café awning, a
// window, the bridge lamp, the gondola lantern, the gondolier's
// ribbon, the bridge cat, the geraniums and the little rowboat).

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, starField, sparkle, crescentMoon, windowPane,
  lampPost, finishPainting, sittingCat, waterShimmer, hexWithAlpha,
} from "./paint-kit.js";

export function paintVenice(ctx, variant) {
  const rand = seededRandom(2468135);
  const twin = variant === "B";

  paintDuskSky(ctx, rand, twin);
  paintFarBank(ctx, rand);
  paintHouses(ctx, twin);
  paintLaundry(ctx, twin);
  paintBridge(ctx, twin);
  paintCanal(ctx, rand);
  paintRowboat(ctx, twin);
  paintGondola(ctx, twin);
  paintForeground(ctx, rand);
  finishPainting(ctx, rand, "rgba(20,10,48,0.30)");
}

function paintDuskSky(ctx, rand, twin) {
  verticalSky(ctx, [
    [0, "#1d1a52"], [0.45, "#4a2c6e"], [0.75, "#a84a72"], [1, "#e87a5e"],
  ], 600, 340);
  starField(ctx, rand, 150, 190, "#ffffff", 1.6);
  // The crescent moon (a difference: its horns flip in B).
  crescentMoon(ctx, 88, 76, 27, "#ffeec2", twin);
  sparkle(ctx, 210, 60, 6, "#ffe9c9");
  sparkle(ctx, 470, 88, 5.4, "#d8e8ff");
  // A distant campanile and domes on the skyline.
  ctx.fillStyle = "#2c2456";
  ctx.fillRect(288, 128, 26, 150);
  polygon(ctx, [[282, 128], [320, 128], [301, 88]], "#2c2456");
  disc(ctx, 301, 84, 5, "#ffd98a");
  windowPane(ctx, 294, 142, 14, 22, true, "#2c2456");
  ctx.fillStyle = "#2c2456";
  ctx.beginPath();
  ctx.arc(392, 262, 44, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(348, 262, 88, 30);
  polygon(ctx, [[384, 222], [400, 222], [392, 196]], "#2c2456");
  disc(ctx, 392, 192, 4.4, "#ffd98a");
  ctx.beginPath();
  ctx.arc(196, 274, 34, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(162, 274, 68, 24);
}

function paintFarBank(ctx, rand) {
  // A row of far houses across the canal bend.
  const houses = [
    [150, 64, 96, "#8c4a62"], [214, 58, 110, "#a86a4a"], [272, 66, 92, "#7a4a72"],
    [338, 60, 104, "#96604a"], [398, 66, 94, "#7d5a7d"],
  ];
  for (const [x, w, h, colour] of houses) {
    ctx.fillStyle = colour;
    ctx.fillRect(x, 392 - h, w, h);
    polygon(ctx, [[x - 5, 392 - h], [x + w + 5, 392 - h],
      [x + w / 2, 392 - h - 24]], "#4a2c4e");
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) {
        const lit = rand() > 0.35;
        windowPane(ctx, x + 12 + c * (w - 38), 392 - h + 16 + r * 30, 14, 19,
          lit, "#3d2450");
      }
    }
  }
}

function paintHouses(ctx, twin) {
  // Tall canal houses left and right, leaning over the water.
  paintHouse(ctx, { x: 0, w: 148, top: 150, wall: "#c86a52", roof: "#6e3a52",
    windows: [[26, 196, true], [88, 196, true], [26, 262, false], [88, 262, true]] });
  paintHouse(ctx, { x: 452, w: 148, top: 138, wall: "#d89a52", roof: "#5e3a5e",
    windows: [[478, 184, true], [540, 184, false], [478, 250, true], [540, 250, true]] });
  // The café under the left house, striped awning (a difference:
  // coral stripes in A, teal in B).
  const awning = twin ? "#2a9d8f" : "#e8544e";
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? "#fff3e0" : awning;
    polygon(ctx, [[16 + i * 21, 330], [37 + i * 21, 330],
      [41 + i * 21, 358], [12 + i * 21, 358]], ctx.fillStyle);
  }
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? "#fff3e0" : awning;
    ctx.beginPath();
    ctx.arc(22.5 + i * 21, 358, 10.5, 0, Math.PI);
    ctx.fill();
  }
  // Café window with a cake stand silhouette and a hanging sign.
  fillRoundRect(ctx, 26, 368, 96, 62, 8, "#4a2c3e");
  const cafeGlow = ctx.createLinearGradient(0, 368, 0, 430);
  cafeGlow.addColorStop(0, "#ffe9a3");
  cafeGlow.addColorStop(1, "#ffb340");
  ctx.fillStyle = cafeGlow;
  fillRoundRect(ctx, 31, 373, 86, 52, 6, cafeGlow);
  glow(ctx, 74, 398, 56, "#ffc95e", 0.5);
  // Silhouettes inside the café: a cake stand, cups, a hanging lamp.
  ctx.fillStyle = "rgba(90,44,32,0.85)";
  ellipse(ctx, 56, 414, 20, 5, "rgba(90,44,32,0.85)");
  fillRoundRect(ctx, 53, 414, 6, 10, 2, "rgba(90,44,32,0.85)");
  disc(ctx, 46, 404, 8, "rgba(90,44,32,0.85)");
  disc(ctx, 60, 402, 9, "rgba(90,44,32,0.85)");
  disc(ctx, 53, 394, 7, "rgba(90,44,32,0.85)");
  fillRoundRect(ctx, 88, 410, 14, 10, 3, "rgba(90,44,32,0.85)");
  fillRoundRect(ctx, 84, 424, 34, 4, 2, "rgba(90,44,32,0.85)");
  strokeLine(ctx, 98, 373, 98, 388, "rgba(90,44,32,0.85)", 3);
  polygon(ctx, [[86, 400], [110, 400], [103, 387], [93, 387]],
    "rgba(90,44,32,0.85)");
  // Little tables and chairs on the fondamenta.
  for (const tx of [44, 104]) {
    ellipse(ctx, tx, 446, 17, 5, "#fff3e0");
    strokeLine(ctx, tx, 446, tx, 464, "#4a3220", 3.4);
    disc(ctx, tx - 6, 440, 3.6, "#e8544e");
    fillRoundRect(ctx, tx + 3, 436, 6, 8, 2, "#ffffff");
  }
  // Geranium window boxes on the right house (a difference: red
  // blooms in A, violet in B).
  const blooms = twin ? "#9a5fd0" : "#e83a4e";
  for (const bx of [474, 536]) {
    fillRoundRect(ctx, bx, 276, 34, 10, 4, "#5e4030");
    for (let i = 0; i < 6; i++) {
      disc(ctx, bx + 4 + i * 5.6, 272 - (i % 2) * 4, 4.6, blooms);
      ellipse(ctx, bx + 6 + i * 5.6, 278, 5, 3, "#2a8f52", 0.4);
    }
    glow(ctx, bx + 17, 272, 26, blooms, 0.35);
  }
  // A window of the right house is a difference: lit in A, dark in B.
  windowPane(ctx, 509, 196, 20, 28, !twin, "#4a2c3e");
  // Mooring poles striped like barber poles.
  for (const [x, y] of [[168, 470], [436, 466], [196, 500]]) {
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? "#fff3e0" : "#2a6e9e";
      ctx.fillRect(x - 4, y - i * 13, 8, 13);
    }
    disc(ctx, x, y - 82, 6, "#c8a03c");
    ellipse(ctx, x, y + 4, 14, 4, "rgba(190,230,255,0.5)");
  }
}

function paintHouse(ctx, house) {
  const { x, w, top, wall, roof, windows } = house;
  const baseY = 452;
  ctx.fillStyle = wall;
  ctx.fillRect(x, top, w, baseY - top);
  ctx.fillStyle = "rgba(255,255,255,0.15)";
  ctx.fillRect(x, top, w * 0.3, baseY - top);
  ctx.fillStyle = "rgba(40,16,48,0.28)";
  ctx.fillRect(x + w * 0.78, top, w * 0.22, baseY - top);
  // Weathered plaster patches.
  ctx.fillStyle = "rgba(255,243,224,0.20)";
  ellipse(ctx, x + w * 0.4, top + 130, 26, 40, "rgba(255,243,224,0.20)", 0.3);
  ellipse(ctx, x + w * 0.72, top + 210, 18, 30, "rgba(255,243,224,0.16)", -0.2);
  // Roof with terracotta tiles and a chimney.
  polygon(ctx, [[x - 10, top + 6], [x + w + 10, top + 6],
    [x + w / 2, top - 44]], roof);
  ctx.strokeStyle = "rgba(255,200,170,0.35)";
  ctx.lineWidth = 2.4;
  for (let i = 1; i <= 3; i++) {
    const t = i / 4;
    ctx.beginPath();
    ctx.moveTo(x - 10 + (w / 2 + 10) * t, top + 6 - 50 * t);
    ctx.lineTo(x + w + 10 - (w / 2 + 10) * t, top + 6 - 50 * t);
    ctx.stroke();
  }
  const chimneyX = x + w * 0.68;
  ctx.fillStyle = "#8a5a52";
  ctx.fillRect(chimneyX, top - 52, 16, 30);
  ellipse(ctx, chimneyX + 8, top - 52, 12, 4.6, "#a87468");
  // Windows with shutters.
  for (const [wx, wy, lit] of windows) {
    ctx.fillStyle = "#2a6e5e";
    ctx.fillRect(wx - 13, wy - 2, 11, 32);
    ctx.fillRect(wx + 22, wy - 2, 11, 32);
    ctx.strokeStyle = "rgba(10,40,32,0.6)";
    ctx.lineWidth = 1.6;
    for (let s = 0; s < 4; s++) {
      strokeLine(ctx, wx - 12, wy + 4 + s * 7, wx - 3, wy + 4 + s * 7,
        "rgba(10,40,32,0.6)", 1.6);
      strokeLine(ctx, wx + 23, wy + 4 + s * 7, wx + 32, wy + 4 + s * 7,
        "rgba(10,40,32,0.6)", 1.6);
    }
    windowPane(ctx, wx, wy, 20, 28, lit, "#4a2c3e");
  }
  // Water door at canal level.
  const doorX = x + w / 2 - 17;
  ctx.fillStyle = "#3d2450";
  ctx.beginPath();
  ctx.moveTo(doorX, baseY);
  ctx.lineTo(doorX, baseY - 44);
  ctx.quadraticCurveTo(doorX + 17, baseY - 62, doorX + 34, baseY - 44);
  ctx.lineTo(doorX + 34, baseY);
  ctx.closePath(); ctx.fill();
  glow(ctx, doorX + 17, baseY - 30, 30, "#ffc95e", 0.4);
}

function paintLaundry(ctx, twin) {
  // Laundry strung between the houses. One shirt is a difference:
  // white in A, rose in B.
  const x1 = 148, y1 = 176, x2 = 452, y2 = 164, sag = 34;
  ctx.strokeStyle = "rgba(20,16,46,0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.stroke();
  const at = (t) => [
    (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2,
    (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2,
  ];
  const shirt = (cx, cy, colour, s = 1) => {
    polygon(ctx, [[cx - 15 * s, cy], [cx + 15 * s, cy], [cx + 24 * s, cy + 13 * s],
      [cx + 15 * s, cy + 20 * s], [cx + 13 * s, cy + 42 * s],
      [cx - 13 * s, cy + 42 * s], [cx - 15 * s, cy + 20 * s],
      [cx - 24 * s, cy + 13 * s]], colour);
    ctx.fillStyle = "rgba(40,20,60,0.14)";
    ctx.fillRect(cx - 13 * s, cy + 34 * s, 26 * s, 8 * s);
    disc(ctx, cx - 10 * s, cy - 2, 3, "#ffd98a");
    disc(ctx, cx + 10 * s, cy - 2, 3, "#ffd98a");
  };
  const [ax, ay] = at(0.2);
  shirt(ax, ay + 2, "#63b8e0", 0.92);
  const [bx, by] = at(0.47);
  shirt(bx, by + 2, twin ? "#ff8ab0" : "#ffffff", 1.05);
  const [cx2, cy2] = at(0.74);
  // A striped towel.
  fillRoundRect(ctx, cx2 - 17, cy2 + 2, 34, 46, 4, "#fff3e0");
  ctx.fillStyle = "#e8544e";
  ctx.fillRect(cx2 - 17, cy2 + 12, 34, 7);
  ctx.fillRect(cx2 - 17, cy2 + 32, 34, 7);
  disc(ctx, cx2 - 12, cy2, 3, "#ffd98a");
  disc(ctx, cx2 + 12, cy2, 3, "#ffd98a");
  // Small socks at the ends.
  for (const t of [0.06, 0.9]) {
    const [sx, sy] = at(t);
    fillRoundRect(ctx, sx - 6, sy + 2, 12, 20, 4, "#ffd98a");
    ellipse(ctx, sx + 3, sy + 22, 8, 5, "#ffd98a");
  }
}

function paintBridge(ctx, twin) {
  // The arched stone bridge across the canal.
  const deckY = 392;
  ctx.fillStyle = "#8a7a8c";
  ctx.beginPath();
  ctx.moveTo(140, deckY + 60);
  ctx.quadraticCurveTo(300, deckY - 66, 460, deckY + 60);
  ctx.lineTo(460, deckY + 84);
  ctx.quadraticCurveTo(300, deckY + 6, 140, deckY + 84);
  ctx.closePath(); ctx.fill();
  // The arch opening over the water.
  ctx.fillStyle = "#241a4e";
  ctx.beginPath();
  ctx.moveTo(216, deckY + 78);
  ctx.quadraticCurveTo(300, deckY - 6, 384, deckY + 78);
  ctx.lineTo(384, deckY + 96);
  ctx.quadraticCurveTo(300, deckY + 30, 216, deckY + 96);
  ctx.closePath(); ctx.fill();
  // Stone courses and the balustrade.
  ctx.strokeStyle = "rgba(40,28,64,0.45)";
  ctx.lineWidth = 2.2;
  for (const off of [18, 38]) {
    ctx.beginPath();
    ctx.moveTo(148, deckY + 60 - off * 0.4);
    ctx.quadraticCurveTo(300, deckY - 66 + off, 452, deckY + 60 - off * 0.4);
    ctx.stroke();
  }
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const x = 152 + t * 296;
    const y = deckY + 52 - Math.sin(t * Math.PI) * 104;
    fillRoundRect(ctx, x - 3.4, y - 24, 6.8, 24, 3, "#a894ac");
    disc(ctx, x, y - 26, 4.6, "#b8a4bc");
  }
  ctx.strokeStyle = "#b8a4bc";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(148, deckY + 24);
  ctx.quadraticCurveTo(300, deckY - 84, 452, deckY + 24);
  ctx.stroke();
  // Steps at both ends.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      fillRoundRect(ctx, 300 + s * (158 + i * 16) - 14, deckY + 44 + i * 14,
        28, 9, 3, "#7a6a82");
    }
  }
  // The bridge lamp (a difference: amber in A, rose in B).
  lampPost(ctx, 300, deckY - 44, 64, twin ? "#ff8ab0" : "#ffe9a3");
  // The bridge cat, watching the gondolas (a difference: gone in B).
  if (!twin) sittingCat(ctx, 392, deckY - 30, 0.72, "#241a42", true);
  // Flower pots on the balustrade.
  for (const px of [208, 452 - 60]) {
    const py = deckY + 52 - Math.sin(((px - 152) / 296) * Math.PI) * 104;
    polygon(ctx, [[px - 11, py - 30], [px + 11, py - 30], [px + 8, py - 14],
      [px - 8, py - 14]], "#b84a52");
    for (let i = 0; i < 5; i++) {
      disc(ctx, px - 8 + i * 4.4, py - 34 - (i % 2) * 4, 4.2,
        i % 2 ? "#ff8ab0" : "#e8544e");
    }
  }
}

function paintCanal(ctx, rand) {
  // The water, catching every light.
  const grad = ctx.createLinearGradient(0, 440, 0, 540);
  grad.addColorStop(0, "#3d2c6e");
  grad.addColorStop(0.5, "#2c2c66");
  grad.addColorStop(1, "#1d2456");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 446, 600, 94);
  // Quay edges.
  ctx.fillStyle = "#5e4a66";
  ctx.fillRect(0, 440, 150, 12);
  ctx.fillRect(450, 440, 150, 12);
  ctx.fillStyle = "rgba(255,233,201,0.25)";
  ctx.fillRect(0, 440, 150, 3);
  ctx.fillRect(450, 440, 150, 3);
  waterShimmer(ctx, rand, 452, 538, 300, ["#ffc95e", "#9fd4ec"]);
  // Long reflections of the lamps and windows.
  for (const [x, colour] of [[74, "#ffb340"], [300, "#ffe9a3"], [519, "#ffb340"],
    [170, "#ff8ab0"], [436, "#7ae0c8"]]) {
    for (let i = 0; i < 9; i++) {
      const y = 458 + i * 9;
      const w = 12 + i * 3.4;
      ctx.globalAlpha = 0.4 - i * 0.035;
      ctx.strokeStyle = colour;
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - w / 2 + (rand() - 0.5) * 8, y);
      ctx.lineTo(x + w / 2 + (rand() - 0.5) * 8, y);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

function paintRowboat(ctx, twin) {
  // A little moored rowboat, left (a difference: teal in A, red in B).
  const x = 118, y = 484;
  const hull = twin ? "#c8403c" : "#2a8f8f";
  ellipse(ctx, x, y + 20, 66, 8, "rgba(160,220,245,0.35)");
  polygon(ctx, [[x - 62, y - 8], [x + 62, y - 8], [x + 42, y + 18],
    [x - 42, y + 18]], hull);
  polygon(ctx, [[x - 62, y - 8], [x + 62, y - 8], [x + 54, y + 2],
    [x - 54, y + 2]], "rgba(255,255,255,0.28)");
  fillRoundRect(ctx, x - 64, y - 13, 128, 7, 3.4, "#6e4a2c");
  // Benches and a coiled rope.
  fillRoundRect(ctx, x - 34, y - 4, 26, 6, 3, "#a8743c");
  fillRoundRect(ctx, x + 12, y - 4, 26, 6, 3, "#a8743c");
  ctx.strokeStyle = "#e8dcc4";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(x + 2, y + 8, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 2, y + 8, 5, 0, Math.PI * 2);
  ctx.stroke();
  // Oar resting across.
  strokeLine(ctx, x - 52, y - 22, x + 30, y + 6, "#a8743c", 4.4);
  ellipse(ctx, x - 58, y - 25, 11, 5, "#a8743c", 0.55);
  // A lantern in the stern.
  glow(ctx, x - 48, y - 26, 26, "#ffc95e", 0.65);
  fillRoundRect(ctx, x - 54, y - 34, 12, 16, 4, "#4a3220");
  fillRoundRect(ctx, x - 51.4, y - 31.4, 6.8, 10.8, 3, "#ffe9a3");
}

function paintGondola(ctx, twin) {
  // The gondola gliding under the bridge, gondolier standing aft.
  const x = 308, y = 500;
  ellipse(ctx, x, y + 22, 150, 10, "rgba(160,220,245,0.30)");
  // Wake.
  ctx.strokeStyle = "rgba(200,240,255,0.55)";
  ctx.lineWidth = 3;
  for (const off of [0, 9, 18]) {
    ctx.beginPath();
    ctx.moveTo(x - 120 - off * 2, y + 14 + off * 0.5);
    ctx.quadraticCurveTo(x - 40, y + 24 + off, x + 90, y + 16 + off * 0.6);
    ctx.stroke();
  }
  // Long black hull with a golden trim line.
  ctx.fillStyle = "#38306a";
  ctx.beginPath();
  ctx.moveTo(x - 148, y - 16);
  ctx.quadraticCurveTo(x - 60, y + 16, x + 40, y + 14);
  ctx.quadraticCurveTo(x + 116, y + 10, x + 150, y - 26);
  ctx.quadraticCurveTo(x + 116, y - 4, x + 40, y - 2);
  ctx.quadraticCurveTo(x - 70, y, x - 148, y - 16);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#c8a03c";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(x - 142, y - 12);
  ctx.quadraticCurveTo(x - 40, y + 8, x + 60, y + 6);
  ctx.quadraticCurveTo(x + 116, y + 2, x + 144, y - 20);
  ctx.stroke();
  // The ferro: steel prow teeth.
  ctx.strokeStyle = "#d8e2f0";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 146, y - 24);
  ctx.quadraticCurveTo(x + 158, y - 48, x + 150, y - 66);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x + 152, y - 40 - i * 8);
    ctx.lineTo(x + 166, y - 42 - i * 8);
    ctx.stroke();
  }
  // Passenger seats with red cushions and a little canopy.
  fillRoundRect(ctx, x - 6, y - 26, 62, 22, 9, "#8c2c4e");
  fillRoundRect(ctx, x - 2, y - 22, 54, 9, 4.4, "#c8405e");
  for (const px of [x + 2, x + 48]) {
    strokeLine(ctx, px, y - 24, px, y - 58, "#c8a03c", 3.4);
  }
  polygon(ctx, [[x - 8, y - 56], [x + 58, y - 56], [x + 48, y - 70],
    [x + 2, y - 70]], "#8c2c4e");
  for (let i = 0; i < 5; i++) {
    disc(ctx, x + 2 + i * 12, y - 54, 3.4, "#ffd98a");
  }
  // A couple under the canopy, heads close.
  disc(ctx, x + 16, y - 38, 9, "#f2c49b");
  ctx.fillStyle = "#4a2c20";
  ctx.beginPath(); ctx.arc(x + 16, y - 42, 9.4, Math.PI, 0); ctx.closePath(); ctx.fill();
  disc(ctx, x + 38, y - 37, 8.6, "#e8b088");
  ctx.fillStyle = "#241a42";
  ctx.beginPath(); ctx.arc(x + 38, y - 41, 9, Math.PI, 0); ctx.closePath(); ctx.fill();
  disc(ctx, x + 46, y - 46, 5, "#241a42");
  // The bow lantern (a difference: amber in A, teal in B).
  const lamp = twin ? "#2ae0c8" : "#ffc95e";
  strokeLine(ctx, x + 118, y - 8, x + 118, y - 44, "#4a3220", 4);
  glow(ctx, x + 118, y - 56, 38, lamp, 0.75);
  fillRoundRect(ctx, x + 107, y - 70, 22, 28, 6, "#4a3220");
  fillRoundRect(ctx, x + 110.4, y - 66.6, 15.2, 21.2, 4, lamp);
  disc(ctx, x + 114.4, y - 61, 3, "#ffffff");
  polygon(ctx, [[x + 104, y - 70], [x + 132, y - 70], [x + 118, y - 82]], "#4a3220");

  // The gondolier, standing aft with his oar. His hat ribbon is a
  // difference: crimson in A, teal in B.
  const gx = x - 96, gy = y - 6;
  ctx.strokeStyle = "#241a42";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(gx, gy - 44); ctx.lineTo(gx - 9, gy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(gx, gy - 44); ctx.lineTo(gx + 13, gy - 2); ctx.stroke();
  // Striped shirt.
  polygon(ctx, [[gx - 13, gy - 44], [gx + 13, gy - 44], [gx + 10, gy - 78],
    [gx - 10, gy - 78]], "#fff3e0");
  ctx.fillStyle = "#c8403c";
  for (let i = 0; i < 3; i++) ctx.fillRect(gx - 12 + i, gy - 72 + i * 11, 24 - i * 2, 5.4);
  // Arms to the oar.
  ctx.strokeStyle = "#f2c49b";
  ctx.lineWidth = 7.4;
  ctx.beginPath();
  ctx.moveTo(gx + 9, gy - 72);
  ctx.quadraticCurveTo(gx + 30, gy - 62, gx + 42, gy - 48);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(gx - 9, gy - 72);
  ctx.quadraticCurveTo(gx - 24, gy - 56, gx - 18, gy - 40);
  ctx.stroke();
  // The long oar trailing in the water.
  strokeLine(ctx, gx + 52, gy - 34, gx - 64, gy + 26, "#a8743c", 5);
  ellipse(ctx, gx - 72, gy + 29, 15, 5.4, "#a8743c", 0.5);
  // Head, straw boater and ribbon.
  disc(ctx, gx, gy - 90, 11, "#f2c49b");
  disc(ctx, gx + 4.4, gy - 89, 1.7, "#2b2140");
  disc(ctx, gx + 8, gy - 85.4, 2.8, "rgba(255,140,140,0.6)");
  ctx.strokeStyle = "rgba(120,60,50,0.85)";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(gx + 3.4, gy - 84, 4, 0.15 * Math.PI, 0.75 * Math.PI);
  ctx.stroke();
  ellipse(ctx, gx, gy - 99, 19, 5, "#f2d98a");
  fillRoundRect(ctx, gx - 11, gy - 112, 22, 14, 5, "#f2d98a");
  const ribbon = twin ? "#2a9d8f" : "#c8283c";
  ctx.fillStyle = ribbon;
  ctx.fillRect(gx - 11, gy - 103, 22, 6);
  polygon(ctx, [[gx - 11, gy - 100], [gx - 24, gy - 92], [gx - 12, gy - 88]], ribbon);
  polygon(ctx, [[gx - 11, gy - 97], [gx - 22, gy - 84], [gx - 10, gy - 86]], ribbon);
}

function paintForeground(ctx, rand) {
  // Lamp posts on both quays.
  lampPost(ctx, 34, 452, 104, "#ffe9a3");
  lampPost(ctx, 568, 452, 104, "#ffe9a3");
  // Pigeons pecking on the quay.
  for (const [x, y, flip] of [[86, 446, 1], [112, 450, -1], [512, 448, -1]]) {
    ellipse(ctx, x, y, 10, 7, "#8aa8c8");
    disc(ctx, x + flip * 9, y - 7, 5.4, "#5e7da8");
    polygon(ctx, [[x + flip * 13, y - 8], [x + flip * 19, y - 6],
      [x + flip * 13, y - 4]], "#f2a541");
    disc(ctx, x + flip * 10, y - 8.4, 1.4, "#14281c");
    polygon(ctx, [[x - flip * 8, y - 2], [x - flip * 18, y - 8],
      [x - flip * 16, y + 2]], "#5e7da8");
    ellipse(ctx, x - flip * 2, y - 2, 6.4, 4, "#a8c4e0", flip * 0.3);
  }
  // Sparkles on the water.
  for (let i = 0; i < 12; i++) {
    ctx.globalAlpha = 0.35 + rand() * 0.5;
    sparkle(ctx, 60 + rand() * 480, 462 + rand() * 66, 3.4 + rand() * 3,
      "#ffe9c9");
  }
  ctx.globalAlpha = 1;
}
