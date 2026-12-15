// paint-atlas-a.js — scenes 13–15 of the 24-scene edition:
// The Aurora Cabin, The Grand Ferris Wheel and Pirate Cove.
// Twelve hidden differences in each; twin B changes them.

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, sparkle, starField, cloud, crescentMoon, gull, bunting,
  festoonLights, windowPane, pineTree, sittingCat, personFigure,
  starShape, finishPainting, hexWithAlpha, waterShimmer,
} from "./paint-kit.js";

// ------------------------------------------------------------------
// 13. The Aurora Cabin — northern lights over a frozen lake.
// ------------------------------------------------------------------
export function paintAurora(ctx, variant) {
  const rand = seededRandom(777001);
  const twin = variant === "B";

  verticalSky(ctx, [[0, "#0a1030"], [0.45, "#14224e"], [0.75, "#1d3a5e"], [1, "#2a5e6e"]], 600, 430);
  starField(ctx, rand, 150, 300, "#ffffff", 1.7);
  // Aurora ribbons: the middle band is a difference (green → pink).
  const bands = [
    { y: 52, colour: "#5ee0a0", alpha: 0.5, width: 30 },
    { y: 92, colour: twin ? "#ff8ab0" : "#3fd8b0", alpha: 0.55, width: 38 },
    { y: 138, colour: "#7a5fd0", alpha: 0.4, width: 26 },
  ];
  for (const band of bands) {
    for (let pass = 0; pass < 3; pass++) {
      ctx.save();
      ctx.globalAlpha = band.alpha * (1 - pass * 0.28);
      ctx.strokeStyle = band.colour;
      ctx.lineWidth = band.width - pass * 9;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-30, band.y + 40);
      ctx.bezierCurveTo(150, band.y - 46, 330, band.y + 52, 630, band.y - 30);
      ctx.stroke();
      ctx.restore();
    }
    // Curtain rays hanging from the ribbon.
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.strokeStyle = band.colour;
    ctx.lineWidth = 5;
    for (let i = 0; i < 22; i++) {
      const x = 16 + i * 27;
      const top = band.y + Math.sin(i * 0.9) * 26;
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x - 8, top + 52 + (i % 4) * 9);
      ctx.stroke();
    }
    ctx.restore();
  }
  crescentMoon(ctx, 516, 74, 25, "#ffeec2", twin);
  if (!twin) sparkle(ctx, 96, 150, 12, "#ffffff");
  sparkle(ctx, 420, 170, 7, "#b8ffe8");
  sparkle(ctx, 180, 210, 6, "#ffe9c9");

  // Snowy mountains and the pine forest.
  polygon(ctx, [[-20, 400], [110, 268], [210, 400]], "#2a3a6e");
  polygon(ctx, [[70, 310], [110, 268], [150, 310], [128, 322], [110, 308], [92, 322]], "#e8f2ff");
  polygon(ctx, [[380, 400], [500, 282], [620, 400]], "#24335e");
  polygon(ctx, [[462, 318], [500, 282], [538, 318], [518, 330], [500, 316], [482, 330]], "#dfeaff");
  for (let i = 0; i < 26; i++) {
    const x = 8 + i * 23 + (rand() - 0.5) * 10;
    pineTree(ctx, x, 424, 52 + rand() * 44, "#123a3a", true);
  }

  // Snowfield and the frozen lake.
  const snow = ctx.createLinearGradient(0, 404, 0, 540);
  snow.addColorStop(0, "#dfeaff");
  snow.addColorStop(1, "#a8c4e8");
  ctx.fillStyle = snow;
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.quadraticCurveTo(200, 402, 400, 416);
  ctx.quadraticCurveTo(520, 424, 600, 412);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  ellipse(ctx, 216, 500, 168, 36, "#7ab8d8");
  ellipse(ctx, 216, 496, 158, 31, "#9fd0ea");
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 2;
  for (const [cx, cy, r] of [[120, 492, 26], [300, 506, 34], [216, 486, 18]]) {
    ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // A fish frozen under the ice (a difference: gone in B).
  if (!twin) {
    ctx.save();
    ctx.translate(216, 498);
    ctx.globalAlpha = 0.85;
    ellipse(ctx, 0, 0, 17, 7.5, "#2a6e9e");
    polygon(ctx, [[-16, 0], [-27, -8], [-27, 8]], "#2a6e9e");
    disc(ctx, 10, -2, 2.4, "#ffffff");
    ctx.restore();
  }
  for (let i = 0; i < 60; i++) {
    ctx.globalAlpha = 0.4 + rand() * 0.6;
    sparkle(ctx, rand() * 600, 424 + rand() * 110, 2.6 + rand() * 2.4, "#ffffff");
  }
  ctx.globalAlpha = 1;

  paintCabin(ctx, twin);
  // Owl on the left pine (a difference: asleep in B).
  pineTree(ctx, 104, 452, 210, "#0f3330", true);
  strokeLine(ctx, 104, 316, 148, 306, "#4a3220", 6);
  paintOwl(ctx, 128, 296, twin);
  pineTree(ctx, 562, 470, 190, "#0f3330", true);
  pineTree(ctx, 30, 486, 150, "#14403a", true);

  // Lantern post by the path (a difference: its colour).
  strokeLine(ctx, 398, 452, 398, 372, "#2b2140", 6);
  polygon(ctx, [[384, 452], [412, 452], [404, 432], [392, 432]], "#2b2140");
  const lamp = twin ? "#ff8ab0" : "#ffc95e";
  glow(ctx, 398, 362, 44, lamp, 0.75);
  fillRoundRect(ctx, 386, 348, 24, 28, 5, lamp);
  disc(ctx, 394, 356, 4, "#ffffff");
  polygon(ctx, [[382, 350], [414, 350], [398, 334]], "#2b2140");
  disc(ctx, 398, 332, 3.4, "#2b2140");

  // Sled with a striped blanket; the husky waits beside it.
  paintSled(ctx, twin);
  if (!twin) paintHusky(ctx, 522, 452);
  // A fox crossing the snow (a difference: gone in B).
  if (!twin) paintFox(ctx, 92, 468, 0.95, "#e87a3c", "#2a9d8f");
  // Footprints wandering to the cabin door.
  ctx.fillStyle = "rgba(120,150,200,0.55)";
  for (let i = 0; i < 7; i++) {
    ellipse(ctx, 356 - i * 13, 470 - i * 6 + (i % 2) * 7, 5, 3, "rgba(120,150,200,0.55)", 0.5);
  }
  finishPainting(ctx, rand, "rgba(6,10,40,0.32)");
}

function paintCabin(ctx, twin) {
  const x = 172, baseY = 448, w = 168, h = 118;
  ellipse(ctx, x + w / 2, baseY + 6, 108, 13, "rgba(90,120,180,0.4)");
  // Log walls.
  ctx.fillStyle = "#7a4a2c";
  ctx.fillRect(x, baseY - h, w, h);
  for (let i = 0; i < 7; i++) {
    const ly = baseY - h + 12 + i * 16;
    strokeLine(ctx, x + 3, ly, x + w - 3, ly, "rgba(60,34,16,0.65)", 3);
    strokeLine(ctx, x + 3, ly + 4, x + w - 3, ly + 4, "rgba(255,214,170,0.28)", 2);
  }
  disc(ctx, x + 8, baseY - h + 8, 6, "#9a6a42");
  disc(ctx, x + w - 8, baseY - h + 8, 6, "#9a6a42");
  // Snowy roof.
  polygon(ctx, [[x - 22, baseY - h + 6], [x + w + 22, baseY - h + 6], [x + w / 2, baseY - h - 78]], "#5e3a20");
  polygon(ctx, [[x - 22, baseY - h + 6], [x + w / 2, baseY - h - 78], [x + w / 2 - 30, baseY - h + 6]],
    "rgba(255,255,255,0.16)");
  ctx.strokeStyle = "#f4f8ff";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 18, baseY - h + 2);
  ctx.lineTo(x + w / 2, baseY - h - 74);
  ctx.lineTo(x + w + 18, baseY - h + 2);
  ctx.stroke();
  // Chimney and its smoke (a difference: no smoke in B).
  ctx.fillStyle = "#8a5a52";
  ctx.fillRect(x + 128, baseY - h - 72, 24, 52);
  ctx.fillStyle = "#f4f8ff";
  ctx.fillRect(x + 124, baseY - h - 78, 32, 9);
  if (!twin) {
    for (let i = 0; i < 5; i++) {
      ctx.globalAlpha = 0.75 - i * 0.13;
      disc(ctx, x + 142 + i * 13, baseY - h - 92 - i * 17, 9 + i * 4.4, "#e8eefc");
    }
    ctx.globalAlpha = 1;
  }
  // Windows: the left one is a difference (dark in B).
  windowPane(ctx, x + 22, baseY - 96, 30, 38, !twin, "#4a2c16");
  windowPane(ctx, x + 112, baseY - 96, 30, 38, true, "#4a2c16");
  // Door with a wreath (a difference: its ribbon colour).
  fillRoundRect(ctx, x + 68, baseY - 82, 38, 82, 8, "#5e3a20");
  strokeLine(ctx, x + 87, baseY - 78, x + 87, baseY - 4, "rgba(40,22,10,0.7)", 3);
  disc(ctx, x + 98, baseY - 40, 3.4, "#ffc95e");
  const wreathY = baseY - 62;
  ctx.strokeStyle = "#2c7d52";
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(x + 87, wreathY, 13, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    disc(ctx, x + 87 + Math.cos(a) * 13, wreathY + Math.sin(a) * 13, 2.6, "#e8544e");
  }
  const ribbon = twin ? "#63b8e0" : "#ffc95e";
  polygon(ctx, [[x + 87, wreathY + 14], [x + 76, wreathY + 8], [x + 77, wreathY + 20]], ribbon);
  polygon(ctx, [[x + 87, wreathY + 14], [x + 98, wreathY + 8], [x + 97, wreathY + 20]], ribbon);
  // Firewood stack and a pair of skis leaning by the wall.
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - (row === 2 ? 1 : 0); i++) {
      const lx = x - 34 + i * 17 + row * 6, ly = baseY - 8 - row * 15;
      disc(ctx, lx, ly, 8, "#a8743c");
      disc(ctx, lx, ly, 4.6, "#e8c9a0");
    }
  }
  ctx.strokeStyle = "#c8283c";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x + w + 16, baseY); ctx.lineTo(x + w + 34, baseY - 86); ctx.stroke();
  ctx.strokeStyle = "#2a8fb0";
  ctx.beginPath(); ctx.moveTo(x + w + 28, baseY); ctx.lineTo(x + w + 46, baseY - 86); ctx.stroke();
  // Warm light spilling from the door.
  glow(ctx, x + 87, baseY - 30, 66, "#ffc95e", 0.35);
}

function paintOwl(ctx, x, y, asleep) {
  ellipse(ctx, x, y + 16, 17, 21, "#7a5a8c");
  ellipse(ctx, x, y + 22, 11, 14, "#e8dcf4");
  disc(ctx, x - 8, y - 4, 9, "#e8dcf4");
  disc(ctx, x + 8, y - 4, 9, "#e8dcf4");
  polygon(ctx, [[x - 15, y - 12], [x - 6, y - 14], [x - 14, y - 24]], "#7a5a8c");
  polygon(ctx, [[x + 15, y - 12], [x + 6, y - 14], [x + 14, y - 24]], "#7a5a8c");
  if (asleep) {
    ctx.strokeStyle = "#2b2140";
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(x - 8, y - 6, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 8, y - 6, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = "#b8ffe8";
    ctx.font = "bold italic 15px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("z", x + 18, y - 16);
    ctx.font = "bold italic 11px Georgia, serif";
    ctx.fillText("z", x + 27, y - 26);
  } else {
    disc(ctx, x - 8, y - 4, 4.6, "#2b2140");
    disc(ctx, x + 8, y - 4, 4.6, "#2b2140");
    disc(ctx, x - 6.6, y - 5.6, 1.6, "#ffffff");
    disc(ctx, x + 9.4, y - 5.6, 1.6, "#ffffff");
  }
  polygon(ctx, [[x - 4, y + 2], [x + 4, y + 2], [x, y + 8]], "#f2a541");
  ellipse(ctx, x - 16, y + 14, 7, 15, "#5e4470", 0.35);
  ellipse(ctx, x + 16, y + 14, 7, 15, "#5e4470", -0.35);
  strokeLine(ctx, x - 7, y + 36, x - 7, y + 42, "#f2a541", 3);
  strokeLine(ctx, x + 7, y + 36, x + 7, y + 42, "#f2a541", 3);
}

function paintSled(ctx, twin) {
  const x = 452, y = 462;
  ellipse(ctx, x, y + 22, 74, 10, "rgba(90,120,180,0.45)");
  ctx.strokeStyle = "#8a5a2c";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 58, y + 18);
  ctx.lineTo(x + 52, y + 18);
  ctx.quadraticCurveTo(x + 70, y + 16, x + 66, y - 2);
  ctx.stroke();
  for (const sx of [-40, -12, 16, 42]) strokeLine(ctx, x + sx, y + 18, x + sx, y + 2, "#8a5a2c", 5);
  for (let i = 0; i < 4; i++) {
    fillRoundRect(ctx, x - 56, y - 6 - i * 2, 116, 7, 3, i % 2 ? "#a8743c" : "#96622f");
  }
  // Striped blanket (a difference: its colour) and a gift on top.
  const blanket = twin ? "#2a9d8f" : "#c8283c";
  fillRoundRect(ctx, x - 48, y - 30, 84, 26, 8, blanket);
  ctx.fillStyle = "rgba(255,243,224,0.85)";
  for (let i = 0; i < 4; i++) ctx.fillRect(x - 40 + i * 22, y - 30, 9, 26);
  fillRoundRect(ctx, x - 30, y - 56, 34, 28, 4, "#2a8fb0");
  ctx.fillStyle = "#ffc95e";
  ctx.fillRect(x - 16, y - 56, 6, 28);
  ctx.fillRect(x - 32, y - 62, 38, 8);
  ellipse(ctx, x - 20, y - 66, 8, 4.6, "#ffc95e", -0.5);
  ellipse(ctx, x - 6, y - 66, 8, 4.6, "#ffc95e", 0.5);
  // Rope handle.
  ctx.strokeStyle = "#6e4a2c";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(x + 58, y + 4);
  ctx.quadraticCurveTo(x + 84, y - 8, x + 92, y + 12);
  ctx.stroke();
}

function paintHusky(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ellipse(ctx, 0, 26, 34, 6, "rgba(90,120,180,0.45)");
  ctx.strokeStyle = "#5e6e8c";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-30, -6);
  ctx.quadraticCurveTo(-48, -22, -38, -38);
  ctx.stroke();
  ellipse(ctx, 0, 0, 34, 19, "#8a9ab8");                    // body
  ellipse(ctx, 4, 8, 26, 12, "#f4f8ff");                    // belly
  for (const lx of [-22, -12, 16, 26]) {
    fillRoundRect(ctx, lx - 5, 8, 10, 20, 5, "#8a9ab8");
    ellipse(ctx, lx, 28, 7, 4, "#f4f8ff");
  }
  disc(ctx, 36, -20, 17, "#8a9ab8");                        // head
  ellipse(ctx, 42, -12, 13, 10, "#f4f8ff");                 // muzzle mask
  polygon(ctx, [[26, -32], [32, -32], [27, -46]], "#5e6e8c"); // ears
  polygon(ctx, [[40, -34], [46, -32], [44, -47]], "#5e6e8c");
  disc(ctx, 52, -14, 4, "#241a42");                         // nose
  disc(ctx, 38, -24, 3, "#241a42");                         // eye
  disc(ctx, 39.2, -25.2, 1.2, "#ffffff");
  ellipse(ctx, 46, -6, 5, 3.4, "#ff8ab0");                  // tongue
  fillRoundRect(ctx, 20, -12, 22, 8, 4, "#c8283c");         // collar
  disc(ctx, 34, -2, 4, "#ffc95e");
  ctx.restore();
}

export function paintFox(ctx, x, y, s, colour, scarf) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ellipse(ctx, 0, 24, 40, 6, "rgba(0,0,0,0.28)");
  // Great brush tail with a white tip.
  ctx.save();
  ctx.rotate(0.5);
  ellipse(ctx, -38, 2, 30, 13, colour);
  ellipse(ctx, -58, 2, 13, 10, "#fff6e6");
  ctx.restore();
  ellipse(ctx, 0, 0, 32, 18, colour);
  ellipse(ctx, 6, 8, 22, 11, "#fff6e6");
  for (const lx of [-20, -10, 14, 24]) {
    fillRoundRect(ctx, lx - 4.6, 8, 9.2, 18, 4.6, colour);
    ellipse(ctx, lx, 26, 6.4, 3.8, "#4a2c16");
  }
  disc(ctx, 34, -16, 16, colour);
  polygon(ctx, [[24, -28], [31, -28], [25, -44]], colour);  // ears
  polygon(ctx, [[40, -29], [47, -26], [45, -43]], colour);
  polygon(ctx, [[26, -30], [29, -30], [26.4, -39]], "#4a2c16");
  polygon(ctx, [[42, -29], [45, -27.4], [44, -38]], "#4a2c16");
  ellipse(ctx, 44, -9, 12, 8.6, "#fff6e6");
  disc(ctx, 54, -12, 3.8, "#241a42");
  disc(ctx, 37, -19, 2.8, "#241a42");
  disc(ctx, 38.2, -20.2, 1.1, "#ffffff");
  if (scarf) {
    fillRoundRect(ctx, 18, -8, 24, 9, 4.5, scarf);
    polygon(ctx, [[24, 0], [33, 0], [31, 18], [23, 15]], scarf);
  }
  ctx.restore();
}

// ------------------------------------------------------------------
// 14. The Grand Ferris Wheel — a fairground night.
// ------------------------------------------------------------------
export function paintFerris(ctx, variant) {
  const rand = seededRandom(424242);
  const twin = variant === "B";
  const hubX = 300, hubY = 238, radius = 142;

  verticalSky(ctx, [[0, "#160f3d"], [0.5, "#2c1a5e"], [0.82, "#5e2a6e"], [1, "#8c3a5e"]], 600, 480);
  starField(ctx, rand, 110, 340, "#ffffff", 1.6);
  crescentMoon(ctx, 64, 196, 21, "#ffeec2", twin);
  firework(ctx, 92, 88, twin ? "#63b8e0" : "#ff8ab0", rand);
  // The right firework only bursts in picture A; picture B paints
  // it invisibly so both twins consume identical randomness.
  if (twin) ctx.globalAlpha = 0;
  firework(ctx, 508, 92, "#ffc95e", rand);
  ctx.globalAlpha = 1;
  cloud(ctx, 470, 190, 0.55, "#4a367e", 0.7);
  cloud(ctx, 120, 300, 0.5, "#3d2c6e", 0.65);

  // Distant fairground silhouettes.
  ctx.fillStyle = "#241448";
  for (const [bx, bw, bh] of [[0, 90, 120], [70, 60, 84], [470, 70, 96], [530, 80, 130]]) {
    ctx.fillRect(bx, 480 - bh, bw, bh);
    polygon(ctx, [[bx - 6, 480 - bh], [bx + bw + 6, 480 - bh], [bx + bw / 2, 480 - bh - 34]], "#241448");
  }
  for (let i = 0; i < 40; i++) {
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    disc(ctx, rand() * 600, 400 + rand() * 66, 2, "#ffd98a");
  }
  ctx.globalAlpha = 1;

  // The wheel: rim, spokes, light bulbs, cabins.
  glow(ctx, hubX, hubY, 210, "#ff8ab0", 0.16);
  ctx.strokeStyle = "#e8dcf4";
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(hubX, hubY, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(200,168,255,0.8)";
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(hubX, hubY, radius - 26, 0, Math.PI * 2); ctx.stroke();
  const cabinColours = ["#e8544e", "#2a9d8f", "#f2a541", "#9a5fd0",
    "#63b8e0", "#e86a9e", "#57c86e", "#ff8a5e"];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const cx = hubX + Math.cos(a) * radius, cy = hubY + Math.sin(a) * radius;
    strokeLine(ctx, hubX, hubY, cx, cy, "rgba(232,220,244,0.85)", 4);
    const a2 = ((i + 0.5) / 8) * Math.PI * 2 - Math.PI / 2;
    strokeLine(ctx, hubX, hubY, hubX + Math.cos(a2) * (radius - 26),
      hubY + Math.sin(a2) * (radius - 26), "rgba(200,168,255,0.55)", 2.6);
  }
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const bx = hubX + Math.cos(a) * radius, by = hubY + Math.sin(a) * radius;
    const colour = ["#ffc95e", "#ff8ab0", "#7ae0c8", "#c8a8ff"][i % 4];
    glow(ctx, bx, by, 13, colour, 0.55);
    disc(ctx, bx, by, 3.6, colour);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const cx = hubX + Math.cos(a) * radius, cy = hubY + Math.sin(a) * radius;
    let colour = cabinColours[i];
    if (i === 0 && twin) colour = "#2a9d8f";        // top cabin: red → teal
    if (i === 6 && twin) colour = "#e8544e";        // left cabin: green → red
    paintCabinCar(ctx, cx, cy, colour);
  }
  // Hub star (a difference: its colour) and the top pennant.
  glow(ctx, hubX, hubY, 52, "#ffc95e", 0.5);
  disc(ctx, hubX, hubY, 21, "#2c1a5e");
  starShape(ctx, hubX, hubY, 16, twin ? "#7ae0c8" : "#ffc95e");
  strokeLine(ctx, hubX, hubY - radius - 34, hubX, hubY - radius - 66, "#e8dcf4", 3.4);
  polygon(ctx, [[hubX, hubY - radius - 66], [hubX + 34, hubY - radius - 57],
    [hubX, hubY - radius - 47]], twin ? "#63b8e0" : "#ff5ea8");
  // Support legs.
  strokeLine(ctx, hubX - 12, hubY + 8, 196, 506, "#3d2c6e", 13);
  strokeLine(ctx, hubX + 12, hubY + 8, 404, 506, "#3d2c6e", 13);
  strokeLine(ctx, 238, 404, 362, 404, "#3d2c6e", 8);
  for (let i = 0; i < 9; i++) {
    disc(ctx, 232 + i * 17, 404, 3, ["#ffc95e", "#ff8ab0", "#7ae0c8"][i % 3]);
  }

  // Fairground ground.
  const ground = ctx.createLinearGradient(0, 470, 0, 540);
  ground.addColorStop(0, "#3d2560");
  ground.addColorStop(1, "#241448");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 470, 600, 70);
  for (let i = 0; i < 70; i++) {
    ctx.globalAlpha = 0.25 + rand() * 0.5;
    disc(ctx, rand() * 600, 478 + rand() * 56, 1.8, "#ffd98a");
  }
  ctx.globalAlpha = 1;

  paintTicketBooth(ctx, twin);
  paintPopcornCart(ctx, twin);
  // A bunch of balloons held high (a difference: one colour).
  const balloonAt = [[500, 300, "#e8544e"], [528, 286, "#ffc95e"],
    [516, 326, twin ? "#57c86e" : "#63b8e0"], [544, 316, "#ff8ab0"], [492, 330, "#9a5fd0"]];
  for (const [bx, by, colour] of balloonAt) {
    ctx.strokeStyle = "rgba(255,243,224,0.7)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(bx, by + 24);
    ctx.quadraticCurveTo(bx - 6, by + 52, 516, 420);
    ctx.stroke();
    ellipse(ctx, bx, by, 17, 21, colour);
    ellipse(ctx, bx - 6, by - 8, 6, 9, "rgba(255,255,255,0.45)", -0.4);
    polygon(ctx, [[bx - 4, by + 20], [bx + 4, by + 20], [bx, by + 27]], colour);
  }
  // Crowd of fairgoers.
  personFigure(ctx, 222, 528, 0.72, "#2a6e9e", { hat: "cap", hatColour: "#e8544e" });
  personFigure(ctx, 268, 532, 0.6, "#e86a9e", { hat: "bobble", hatColour: "#ffd98a", flip: true });
  personFigure(ctx, 330, 530, 0.76, "#2a9d8f", { hat: "bowler", scarf: "#ffc95e" });
  personFigure(ctx, 384, 528, 0.64, "#7a3b8c", { hat: "top", flip: true });
  personFigure(ctx, 516, 470, 0.7, "#c8283c", { hat: "cap", hatColour: "#2a9d8f" });
  // Bunting across the front (a difference: one flag).
  strokeLine(ctx, 168, 522, 168, 462, "#2b2140", 5);
  strokeLine(ctx, 432, 522, 432, 462, "#2b2140", 5);
  bunting(ctx, 168, 464, 432, 464, 24, 11,
    ["#e8544e", "#ffc95e", "#2a9d8f", "#63b8e0", "#ff8ab0"],
    twin ? { 5: "#57c86e" } : null);
  festoonLights(ctx, 20, 330, 196, 300, 30, 9,
    ["#ffc95e", "#ff8ab0", "#7ae0c8"], rand);
  festoonLights(ctx, 404, 300, 586, 336, 30, 9,
    ["#7ae0c8", "#ffc95e", "#ff8ab0"], rand);
  finishPainting(ctx, rand, "rgba(16,6,44,0.3)");
}

function firework(ctx, x, y, colour, rand) {
  glow(ctx, x, y, 66, colour, 0.4);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + rand() * 0.2;
    const len = 30 + rand() * 26;
    ctx.strokeStyle = hexWithAlpha(colour, 0.9);
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 8, y + Math.sin(a) * 8);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
    disc(ctx, x + Math.cos(a) * (len + 5), y + Math.sin(a) * (len + 5), 2.8, "#ffffff");
  }
  sparkle(ctx, x, y, 10, "#ffffff");
}

function paintCabinCar(ctx, x, y, colour) {
  strokeLine(ctx, x, y - 4, x, y + 12, "#e8dcf4", 4);
  ellipse(ctx, x, y + 40, 26, 5, "rgba(10,6,32,0.35)");
  fillRoundRect(ctx, x - 25, y + 12, 50, 34, 12, colour);
  fillRoundRect(ctx, x - 25, y + 12, 50, 13, 6, "rgba(255,255,255,0.32)");
  fillRoundRect(ctx, x - 17, y + 17, 34, 17, 7, "#fff3cf");
  glow(ctx, x, y + 25, 26, "#ffc95e", 0.4);
  disc(ctx, x - 8, y + 27, 5.4, "#f2c49b");
  disc(ctx, x + 9, y + 27, 5.4, "#c98a5e");
  ctx.fillStyle = "rgba(43,33,64,0.85)";
  ctx.beginPath(); ctx.arc(x - 8, y + 23, 5.6, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 9, y + 23, 5.6, Math.PI, 0); ctx.closePath(); ctx.fill();
  fillRoundRect(ctx, x - 27, y + 8, 54, 8, 4, "#2c1a5e");
}

function paintTicketBooth(ctx, twin) {
  const x = 36, baseY = 512;
  ellipse(ctx, x + 56, baseY + 4, 68, 9, "rgba(0,0,0,0.4)");
  ctx.fillStyle = "#7a3b8c";
  ctx.fillRect(x, baseY - 118, 112, 118);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fillRect(x, baseY - 118, 34, 118);
  // Striped awning roof.
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? "#fff3e0" : "#e8544e";
    polygon(ctx, [[x - 8 + i * 22, baseY - 118], [x + 14 + i * 22, baseY - 118],
      [x + 56 + (i - 2.5) * 7, baseY - 158]], i % 2 ? "#fff3e0" : "#e8544e");
  }
  disc(ctx, x + 56, baseY - 162, 6, "#ffc95e");
  // A cat asleep on the roof (a difference: gone in B).
  if (!twin) sittingCat(ctx, x + 56, baseY - 172, 0.82, "#1d1838", true);
  // Sign: moon in A, star in B (a difference).
  fillRoundRect(ctx, x + 16, baseY - 112, 80, 34, 9, "#241448");
  ctx.strokeStyle = "#ffc95e";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(x + 16, baseY - 112, 80, 34, 9);
  ctx.stroke();
  if (twin) starShape(ctx, x + 38, baseY - 95, 12, "#ffe9a3");
  else crescentMoon(ctx, x + 38, baseY - 95, 11, "#ffe9a3", false);
  ctx.fillStyle = "#fff3e0";
  ctx.font = "bold 15px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("TICKETS", x + 54, baseY - 89);
  // Window with the ticket seller.
  fillRoundRect(ctx, x + 18, baseY - 68, 76, 52, 8, "#fff3cf");
  glow(ctx, x + 56, baseY - 42, 40, "#ffc95e", 0.4);
  disc(ctx, x + 56, baseY - 46, 13, "#f2c49b");
  ctx.fillStyle = "#2a9d8f";
  ctx.beginPath(); ctx.arc(x + 56, baseY - 52, 13.6, Math.PI, 0); ctx.closePath(); ctx.fill();
  ellipse(ctx, x + 56, baseY - 52, 18, 4, "#2a9d8f");
  disc(ctx, x + 61, baseY - 45, 2, "#241a42");
  disc(ctx, x + 64, baseY - 39, 3.4, "rgba(255,140,140,0.6)");
  fillRoundRect(ctx, x + 12, baseY - 18, 88, 10, 4, "#5e2a6e");
  for (let i = 0; i < 5; i++) {
    fillRoundRect(ctx, x + 20 + i * 16, baseY - 26, 12, 9, 2, ["#ffc95e", "#ff8ab0", "#7ae0c8", "#63b8e0", "#ff8a5e"][i]);
  }
}

function paintPopcornCart(ctx, twin) {
  const x = 452, baseY = 512;
  ellipse(ctx, x + 56, baseY + 4, 70, 9, "rgba(0,0,0,0.4)");
  // Glass box of popcorn.
  fillRoundRect(ctx, x + 8, baseY - 104, 96, 74, 8, "rgba(200,230,255,0.28)");
  ctx.fillStyle = "#c8283c";
  ctx.fillRect(x + 8, baseY - 52, 96, 22);
  for (let i = 0; i < 26; i++) {
    const px = x + 18 + (i % 7) * 13 + (i % 3) * 2;
    const py = baseY - 62 - Math.floor(i / 7) * 12;
    disc(ctx, px, py, 7.4, "#fff6e0");
    disc(ctx, px - 2, py - 2, 3, "#ffe9a3");
  }
  ctx.strokeStyle = "#e8c88a";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(x + 8, baseY - 104, 96, 74, 8); ctx.stroke();
  // Striped awning (a difference: its colour).
  const stripe = twin ? "#2a9d8f" : "#e8544e";
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? "#fff3e0" : stripe;
    polygon(ctx, [[x + i * 19, baseY - 104], [x + 19 + i * 19, baseY - 104],
      [x + 56 + (i - 2.5) * 8, baseY - 140]], i % 2 ? "#fff3e0" : stripe);
    disc(ctx, x + 9 + i * 19, baseY - 102, 6, i % 2 ? "#fff3e0" : stripe);
  }
  disc(ctx, x + 56, baseY - 144, 6, "#ffc95e");
  // Cart body, big wheel and handle.
  fillRoundRect(ctx, x + 4, baseY - 30, 104, 26, 6, "#7a3b8c");
  ctx.fillStyle = "#fff3e0";
  ctx.font = "bold 14px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("POPCORN", x + 56, baseY - 13);
  disc(ctx, x + 30, baseY - 2, 15, "#2b2140");
  disc(ctx, x + 30, baseY - 2, 10, "#e8c88a");
  disc(ctx, x + 30, baseY - 2, 3.6, "#2b2140");
  strokeLine(ctx, x + 104, baseY - 24, x + 126, baseY - 44, "#e8c88a", 5);
  // A striped popcorn tub on the counter.
  polygon(ctx, [[x + 78, baseY - 30], [x + 100, baseY - 30], [x + 96, baseY - 56], [x + 82, baseY - 56]], "#fff3e0");
  ctx.fillStyle = "#e8544e";
  ctx.fillRect(x + 85, baseY - 56, 7, 26);
  for (const [px, py] of [[84, -60], [92, -64], [99, -59]]) disc(ctx, x + px, baseY + py, 6.4, "#fff6e0");
}

// ------------------------------------------------------------------
// 15. Pirate Cove — a ship, a palm and buried treasure.
// ------------------------------------------------------------------
export function paintPirate(ctx, variant) {
  const rand = seededRandom(1357911);
  const twin = variant === "B";

  verticalSky(ctx, [[0, "#2c3a7d"], [0.4, "#7a5aa8"], [0.72, "#e87a8a"], [1, "#ffb36b"]], 600, 330);
  for (let i = 0; i < 50; i++) {
    ctx.globalAlpha = 0.3 + rand() * 0.6;
    disc(ctx, rand() * 600, rand() * 120, 0.7 + rand() * 1.4, "#ffffff");
  }
  ctx.globalAlpha = 1;
  glow(ctx, 300, 322, 130, "#ffb340", 0.65);
  disc(ctx, 300, 322, 34, "#ffe9a3");
  cloud(ctx, 110, 120, 0.8, "#ffb8c9", 0.8);
  cloud(ctx, 500, 84, 0.66, "#ffc9d9", 0.75);
  cloud(ctx, 330, 60, 0.55, "#c9b8ec", 0.6);
  // Gulls (one is a difference: gone in B).
  gull(ctx, 180, 130, 12, "#3d2c5e", 0.5);
  if (!twin) gull(ctx, 248, 88, 13, "#3d2c5e", 0.55);
  gull(ctx, 420, 140, 10, "#3d2c5e", 0.45);
  gull(ctx, 90, 190, 9, "#3d2c5e", 0.5);

  // Sea.
  const sea = ctx.createLinearGradient(0, 318, 0, 540);
  sea.addColorStop(0, "#2a8fb0");
  sea.addColorStop(1, "#14506e");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 318, 600, 222);
  waterShimmer(ctx, rand, 322, 536, 300, ["#ffd98a", "#bfe8ff"]);

  paintShip(ctx, twin);
  // Sandy island sweeping in from the left.
  const sand = ctx.createLinearGradient(0, 380, 0, 540);
  sand.addColorStop(0, "#f2d8a0");
  sand.addColorStop(1, "#dcae6e");
  ctx.fillStyle = sand;
  ctx.beginPath();
  ctx.moveTo(0, 392);
  ctx.quadraticCurveTo(150, 368, 268, 404);
  ctx.quadraticCurveTo(360, 434, 372, 540);
  ctx.lineTo(0, 540);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(6, 396);
  ctx.quadraticCurveTo(150, 372, 266, 406);
  ctx.quadraticCurveTo(348, 432, 364, 520);
  ctx.stroke();
  for (let i = 0; i < 46; i++) {
    ctx.globalAlpha = 0.35 + rand() * 0.45;
    disc(ctx, rand() * 330, 420 + rand() * 112, 1.7, "#fff3cf");
  }
  ctx.globalAlpha = 1;

  paintPalm(ctx, twin);
  // The parrot on a bent branch (a difference: its colours).
  strokeLine(ctx, 96, 262, 152, 246, "#6e4a2c", 7);
  paintParrot(ctx, 126, 228, twin);
  paintTreasureChest(ctx, twin);
  // The X that marks the spot (a difference: gone in B).
  if (!twin) {
    strokeLine(ctx, 258, 474, 286, 502, "#a84a3c", 7);
    strokeLine(ctx, 286, 474, 258, 502, "#a84a3c", 7);
  }
  // A crab on the sand (a difference: gone in B).
  if (!twin) paintCrab(ctx, 336, 502, 0.95, "#e8544e");
  // Rowboat pulled up at the waterline (a difference: its colour).
  paintRowboat(ctx, twin);
  // Barrels on a little jetty (a difference: one stripe).
  paintBarrels(ctx, twin);
  // A message in a bottle bobbing by (a difference: gone in B).
  if (!twin) {
    ctx.save();
    ctx.translate(398, 514);
    ctx.rotate(0.5);
    fillRoundRect(ctx, -9, -22, 18, 34, 7, "rgba(87,200,168,0.75)");
    fillRoundRect(ctx, -4.6, -32, 9.2, 12, 3, "rgba(87,200,168,0.85)");
    fillRoundRect(ctx, -4.6, -36, 9.2, 6, 2.4, "#a8743c");
    fillRoundRect(ctx, -5.4, -14, 10.8, 20, 3, "#fff3cf");
    ctx.restore();
    ctx.strokeStyle = "rgba(190,232,255,0.7)";
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(398, 522, 30, 7, 0, 0.1 * Math.PI, 0.95 * Math.PI); ctx.stroke();
  }
  // Shells and a starfish along the shore.
  for (const [sx, sy, colour] of [[60, 512, "#ff8ab0"], [168, 524, "#ffffff"], [300, 532, "#ffb36b"]]) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(sx, sy, 9, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    for (let i = -2; i <= 2; i++) strokeLine(ctx, sx, sy, sx + i * 4, sy - 8, "rgba(160,90,90,0.6)", 1.6);
  }
  starShape(ctx, 228, 516, 13, "#f28c4e", 0.4);
  finishPainting(ctx, rand, "rgba(30,14,52,0.26)");
}

function paintShip(ctx, twin) {
  const hullY = 392;
  ellipse(ctx, 452, hullY + 34, 118, 13, "rgba(10,40,70,0.45)");
  // Masts and rigging.
  strokeLine(ctx, 424, hullY - 10, 424, 84, "#5e3a20", 7);
  strokeLine(ctx, 502, hullY - 6, 502, 150, "#5e3a20", 6);
  ctx.strokeStyle = "rgba(43,33,64,0.6)";
  ctx.lineWidth = 2;
  for (const [x1, y1, x2, y2] of [[424, 92, 352, hullY - 16], [424, 92, 502, 156],
    [502, 156, 556, hullY - 20], [424, 200, 352, hullY - 16]]) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  // The black flag (a difference: its colour).
  const flag = twin ? "#7a1f2e" : "#241a42";
  ctx.fillStyle = flag;
  ctx.beginPath();
  ctx.moveTo(424, 84);
  ctx.quadraticCurveTo(452, 76, 478, 86);
  ctx.quadraticCurveTo(452, 96, 424, 104);
  ctx.closePath();
  ctx.fill();
  disc(ctx, 446, 90, 8, "#fff6e6");                       // skull
  disc(ctx, 443, 89, 2.2, flag);
  disc(ctx, 449, 89, 2.2, flag);
  strokeLine(ctx, 436, 100, 456, 94, "#fff6e6", 3);
  strokeLine(ctx, 436, 94, 456, 100, "#fff6e6", 3);
  // Sails: the great sail carries an emblem (anchor → star).
  const sail = (cx, top, w, h, emblem) => {
    ctx.fillStyle = "#fff3e0";
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, top);
    ctx.quadraticCurveTo(cx, top + h * 0.55, cx - w / 2 + 8, top + h);
    ctx.lineTo(cx + w / 2 - 8, top + h);
    ctx.quadraticCurveTo(cx, top + h * 0.55, cx + w / 2, top);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(220,180,140,0.35)";
    ctx.beginPath();
    ctx.moveTo(cx + w * 0.18, top);
    ctx.quadraticCurveTo(cx + w * 0.3, top + h * 0.55, cx + w / 2 - 8, top + h);
    ctx.lineTo(cx + w / 2, top);
    ctx.closePath();
    ctx.fill();
    strokeLine(ctx, cx - w / 2 - 8, top, cx + w / 2 + 8, top, "#5e3a20", 6);
    if (emblem === "anchor") {
      ctx.strokeStyle = "#c8283c";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx, top + h * 0.3); ctx.lineTo(cx, top + h * 0.72); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, top + h * 0.26, 8, 0, Math.PI * 2); ctx.stroke();
      strokeLine(ctx, cx - 16, top + h * 0.42, cx + 16, top + h * 0.42, "#c8283c", 6);
      ctx.beginPath(); ctx.arc(cx, top + h * 0.58, 19, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    } else if (emblem === "star") {
      starShape(ctx, cx, top + h * 0.5, 24, "#c8283c");
    }
  };
  sail(424, 118, 118, 96, twin ? "star" : "anchor");
  sail(424, 226, 138, 104, null);
  sail(502, 168, 84, 78, null);
  sail(502, 256, 96, 84, null);
  // Crow's nest with a lookout.
  polygon(ctx, [[406, 118], [442, 118], [436, 140], [412, 140]], "#7a4a2c");
  disc(ctx, 424, 108, 9, "#f2c49b");
  ctx.fillStyle = "#241a42";
  ctx.beginPath(); ctx.arc(424, 104, 10, Math.PI, 0); ctx.closePath(); ctx.fill();
  ellipse(ctx, 424, 104, 15, 3.6, "#241a42");
  disc(ctx, 424, 92, 4.6, "#fff6e6");
  // Hull with gold trim and portholes.
  ctx.fillStyle = "#6e3a24";
  ctx.beginPath();
  ctx.moveTo(344, hullY - 26);
  ctx.lineTo(562, hullY - 26);
  ctx.quadraticCurveTo(548, hullY + 30, 492, hullY + 38);
  ctx.lineTo(402, hullY + 38);
  ctx.quadraticCurveTo(358, hullY + 28, 344, hullY - 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#8a4f2e";
  ctx.fillRect(344, hullY - 26, 218, 16);
  strokeLine(ctx, 348, hullY - 2, 558, hullY - 2, "#ffc95e", 5);
  for (let i = 0; i < 6; i++) {
    const px = 378 + i * 32;
    disc(ctx, px, hullY + 16, 8, "#3a2412");
    disc(ctx, px, hullY + 16, 5.6, "#ffd98a");
    glow(ctx, px, hullY + 16, 13, "#ffc95e", 0.4);
  }
  // Stern castle and its lantern (a difference: the lantern colour).
  ctx.fillStyle = "#7a4426";
  ctx.fillRect(508, hullY - 66, 54, 44);
  polygon(ctx, [[502, hullY - 64], [568, hullY - 64], [535, hullY - 88]], "#5e3a20");
  windowPane(ctx, 522, hullY - 56, 24, 28, true, "#4a2c16");
  strokeLine(ctx, 535, hullY - 88, 535, hullY - 104, "#4a3220", 4);
  const lantern = twin ? "#7ae0c8" : "#ffc95e";
  glow(ctx, 535, hullY - 112, 30, lantern, 0.8);
  fillRoundRect(ctx, 526, hullY - 124, 18, 22, 5, lantern);
  disc(ctx, 531, hullY - 118, 3.4, "#ffffff");
  // Bow sprit and figurehead.
  strokeLine(ctx, 352, hullY - 22, 300, hullY - 58, "#5e3a20", 6);
  disc(ctx, 346, hullY - 34, 11, "#ffc95e");
  starShape(ctx, 346, hullY - 34, 8, "#c8283c");
  // Anchor hanging at the bow.
  ctx.strokeStyle = "#3a3f52";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(366, hullY - 8); ctx.lineTo(366, hullY + 26); ctx.stroke();
  ctx.beginPath(); ctx.arc(366, hullY + 14, 15, 0.05 * Math.PI, 0.95 * Math.PI); ctx.stroke();
  strokeLine(ctx, 354, hullY + 2, 378, hullY + 2, "#3a3f52", 5);
}

function paintPalm(ctx, twin) {
  const baseX = 128, baseY = 452;
  ellipse(ctx, baseX + 14, baseY + 6, 62, 10, "rgba(160,110,60,0.45)");
  ctx.strokeStyle = "#8a6238";
  ctx.lineWidth = 17;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(baseX, baseY);
  ctx.quadraticCurveTo(baseX + 6, baseY - 130, baseX + 34, baseY - 238);
  ctx.stroke();
  ctx.strokeStyle = "rgba(90,58,28,0.7)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const t = i / 7;
    const px = baseX + 30 * t * t, py = baseY - 30 - t * 196;
    ctx.beginPath(); ctx.moveTo(px - 8, py); ctx.lineTo(px + 9, py - 6); ctx.stroke();
  }
  const topX = baseX + 34, topY = baseY - 242;
  // Fronds.
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI * 0.92 + (i / 7) * Math.PI * 0.95;
    const ex = topX + Math.cos(a) * 96, ey = topY + Math.sin(a) * 62 + 34;
    ctx.strokeStyle = i % 2 ? "#2c9d5e" : "#35b56e";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(topX + Math.cos(a) * 62, topY + Math.sin(a) * 52 - 22, ex, ey);
    ctx.stroke();
    ctx.lineWidth = 4.6;
    for (let j = 1; j <= 4; j++) {
      const t = j / 5;
      const lx = topX + (ex - topX) * t, ly = topY + (ey - topY) * t - Math.sin(t * Math.PI) * 20;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + Math.cos(a + 0.9) * 20, ly + 15);
      ctx.stroke();
    }
  }
  // Coconuts (a difference: gone in B).
  if (!twin) {
    disc(ctx, topX - 12, topY + 16, 10, "#6e4a2c");
    disc(ctx, topX + 10, topY + 18, 10, "#7a5230");
    disc(ctx, topX - 1, topY + 28, 9, "#5e3f24");
    disc(ctx, topX - 15, topY + 12, 3, "rgba(255,255,255,0.5)");
  }
  // Grass tufts at the base.
  ctx.strokeStyle = "#57a86e";
  ctx.lineWidth = 4;
  for (const gx of [72, 96, 168, 196]) {
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(gx, baseY + 4);
      ctx.quadraticCurveTo(gx + i * 5, baseY - 14, gx + i * 9, baseY - 24 + Math.abs(i) * 4);
      ctx.stroke();
    }
  }
}

function paintParrot(ctx, x, y, twin) {
  const body = twin ? "#2a8fb0" : "#e8544e";
  const wing = twin ? "#63b8e0" : "#2a9d8f";
  ctx.save();
  ctx.translate(x, y);
  polygon(ctx, [[-4, 10], [-18, 52], [-7, 54], [4, 14]], wing);
  ellipse(ctx, 0, 0, 15, 22, body, 0.22);
  ellipse(ctx, 4, 5, 9, 14, "rgba(255,255,255,0.35)", 0.22);
  ellipse(ctx, -7, 0, 9, 17, wing, 0.35);
  disc(ctx, 10, -22, 11.5, body);
  polygon(ctx, [[19, -27], [33, -20], [19, -14]], "#f2f2f2");
  polygon(ctx, [[19, -16], [28, -13], [19, -9]], "#d8d8e8");
  disc(ctx, 13, -24, 3, "#ffffff");
  disc(ctx, 13.8, -24, 1.7, "#241a42");
  disc(ctx, 17, -17, 4, "rgba(255,140,140,0.55)");
  for (let i = 0; i < 3; i++) strokeLine(ctx, 4 + i * 3.4, -31, -3 + i * 5.4, -43, wing, 3.8);
  // Eye patch, because pirate.
  disc(ctx, 13, -24, 5.4, "#241a42");
  strokeLine(ctx, 4, -32, 20, -17, "#241a42", 2.6);
  strokeLine(ctx, -2, 20, -2, 28, "#8a94a8", 3);
  strokeLine(ctx, 7, 20, 7, 28, "#8a94a8", 3);
  ctx.restore();
}

function paintTreasureChest(ctx, twin) {
  const x = 214, baseY = 486;
  ellipse(ctx, x, baseY + 6, 62, 10, "rgba(160,110,60,0.5)");
  // Gold spilling out.
  glow(ctx, x, baseY - 52, 56, "#ffc95e", 0.55);
  for (const [gx, gy, r] of [[-30, -48, 13], [-8, -58, 15], [16, -56, 14], [34, -46, 12], [2, -44, 12]]) {
    disc(ctx, x + gx, baseY + gy, r, "#ffc95e");
    disc(ctx, x + gx - 3, baseY + gy - 3, r * 0.4, "#ffe9a3");
  }
  // The great gem on top (a difference: ruby → emerald).
  const gem = twin ? "#2a9d63" : "#e02e4e";
  polygon(ctx, [[x, baseY - 88], [x + 15, baseY - 68], [x, baseY - 52], [x - 15, baseY - 68]], gem);
  polygon(ctx, [[x, baseY - 88], [x + 15, baseY - 68], [x, baseY - 68]], "rgba(255,255,255,0.4)");
  sparkle(ctx, x + 20, baseY - 84, 8, "#ffffff");
  // Open lid leaning back.
  ctx.save();
  ctx.translate(x - 46, baseY - 44);
  ctx.rotate(-0.7);
  fillRoundRect(ctx, -6, -34, 98, 36, 14, "#7a4a2c");
  ctx.fillStyle = "#5e3a20";
  ctx.fillRect(38, -34, 12, 36);
  ctx.restore();
  // Chest body with iron bands and a lock.
  fillRoundRect(ctx, x - 48, baseY - 46, 96, 48, 8, "#8a5a34");
  for (let i = 0; i < 3; i++) strokeLine(ctx, x - 46, baseY - 32 + i * 14, x + 46, baseY - 32 + i * 14,
    "rgba(70,42,18,0.7)", 3);
  ctx.fillStyle = "#3a3f52";
  ctx.fillRect(x - 48, baseY - 46, 13, 48);
  ctx.fillRect(x + 35, baseY - 46, 13, 48);
  ctx.fillRect(x - 7, baseY - 46, 14, 48);
  fillRoundRect(ctx, x - 13, baseY - 34, 26, 28, 6, "#ffc95e");
  disc(ctx, x, baseY - 24, 5, "#7a4a20");
  fillRoundRect(ctx, x - 2.6, baseY - 24, 5.2, 11, 2.6, "#7a4a20");
  // Coins scattered in the sand.
  for (const [cx, cy] of [[-64, 2], [-52, 8], [58, 4], [70, 10], [30, 12]]) {
    ellipse(ctx, x + cx, baseY + cy, 8, 4, "#ffc95e");
    ellipse(ctx, x + cx, baseY + cy - 1.6, 8, 4, "#ffe9a3");
  }
}

function paintCrab(ctx, x, y, s, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3.6;
  ctx.lineCap = "round";
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(side * 15, 2 + i * 3);
      ctx.quadraticCurveTo(side * 28, 4 + i * 4, side * 32, 13 + i * 3);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(side * 13, -4);
    ctx.quadraticCurveTo(side * 28, -13, side * 30, -22);
    ctx.stroke();
    disc(ctx, side * 31, -25, 8.6, colour);
    polygon(ctx, [[side * 31, -25], [side * 43, -32], [side * 41, -19]], colour);
  }
  ellipse(ctx, 0, 0, 20, 14, colour);
  ellipse(ctx, -5, -4, 11, 6.4, "rgba(255,255,255,0.28)");
  for (const side of [-1, 1]) {
    strokeLine(ctx, side * 6, -11, side * 7, -20, colour, 3);
    disc(ctx, side * 7, -22, 4.6, "#ffffff");
    disc(ctx, side * 7, -22, 2.3, "#241a42");
  }
  ctx.restore();
}

function paintRowboat(ctx, twin) {
  const x = 118, y = 486;
  ellipse(ctx, x, y + 26, 74, 10, "rgba(160,110,60,0.5)");
  const hull = twin ? "#c8283c" : "#2a8fb0";
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(x - 66, y - 14);
  ctx.lineTo(x + 66, y - 14);
  ctx.quadraticCurveTo(x + 52, y + 22, x + 24, y + 26);
  ctx.lineTo(x - 24, y + 26);
  ctx.quadraticCurveTo(x - 52, y + 22, x - 66, y - 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#8a6238";
  ctx.fillRect(x - 66, y - 18, 132, 8);
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillRect(x - 58, y + 2, 116, 6);
  // Bench seats and an oar.
  ctx.fillStyle = "#a8743c";
  ctx.fillRect(x - 40, y - 12, 26, 7);
  ctx.fillRect(x + 14, y - 12, 26, 7);
  strokeLine(ctx, x + 30, y - 26, x + 74, y + 14, "#8a6238", 6);
  ellipse(ctx, x + 78, y + 18, 13, 6, "#a8743c", 0.7);
  // A lantern and a coil of rope aboard.
  glow(ctx, x - 48, y - 30, 24, "#ffc95e", 0.7);
  fillRoundRect(ctx, x - 56, y - 42, 16, 20, 4, "#ffc95e");
  polygon(ctx, [[x - 59, y - 40], [x - 37, y - 40], [x - 48, y - 52]], "#5e3a20");
  ctx.strokeStyle = "#c8a06e";
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.arc(x + 2, y - 16, 11, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 2, y - 16, 6, 0, Math.PI * 2); ctx.stroke();
}

function paintBarrels(ctx, twin) {
  // Little jetty planks.
  ctx.fillStyle = "#7a5230";
  ctx.fillRect(468, 492, 132, 12);
  for (const px of [482, 530, 578]) ctx.fillRect(px, 492, 10, 34);
  for (let i = 0; i < 5; i++) strokeLine(ctx, 492 + i * 26, 492, 492 + i * 26, 504, "rgba(60,36,16,0.7)", 3);
  const barrel = (x, baseY, stripe) => {
    ellipse(ctx, x, baseY + 3, 30, 6, "rgba(10,40,70,0.4)");
    ctx.fillStyle = "#96622f";
    ctx.beginPath();
    ctx.moveTo(x - 24, baseY - 52);
    ctx.quadraticCurveTo(x - 30, baseY - 26, x - 24, baseY);
    ctx.lineTo(x + 24, baseY);
    ctx.quadraticCurveTo(x + 30, baseY - 26, x + 24, baseY - 52);
    ctx.closePath();
    ctx.fill();
    ellipse(ctx, x, baseY - 52, 24, 7, "#b57f45");
    ctx.fillStyle = stripe;
    ctx.fillRect(x - 27, baseY - 40, 54, 9);
    ctx.fillRect(x - 27, baseY - 16, 54, 9);
    strokeLine(ctx, x - 8, baseY - 50, x - 9, baseY - 2, "rgba(90,58,28,0.65)", 3);
    strokeLine(ctx, x + 9, baseY - 50, x + 8, baseY - 2, "rgba(90,58,28,0.65)", 3);
  };
  barrel(498, 492, "#3a3f52");
  // The right barrel's bands are a difference (iron → gold).
  barrel(556, 492, twin ? "#ffc95e" : "#3a3f52");
  barrel(527, 446, "#3a3f52");
  // A seagull perched on the top barrel.
  ellipse(ctx, 527, 432, 15, 10, "#f4f8ff");
  disc(ctx, 540, 424, 7.6, "#f4f8ff");
  polygon(ctx, [[547, 422], [558, 426], [547, 429]], "#f2a541");
  disc(ctx, 542, 423, 1.9, "#241a42");
  ellipse(ctx, 522, 430, 10, 6, "#c3cbe8", -0.3);
  strokeLine(ctx, 524, 441, 524, 448, "#f2a541", 2.6);
  strokeLine(ctx, 531, 441, 531, 448, "#f2a541", 2.6);
}
