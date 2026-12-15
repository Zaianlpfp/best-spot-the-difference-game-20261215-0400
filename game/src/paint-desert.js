// paint-desert.js — Level 8: "The Desert Oasis".
// A caravan camped by still water under a crescent moon: dunes,
// date palms, a striped tent, camels and a campfire. Twin B changes
// ten details (the moon's horns, a shooting star, the date cluster,
// the tent flag, the camel's blanket, a lantern, a pond flower, an
// amphora, a traveller's scarf and the fennec fox).

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, starField, sparkle, crescentMoon, finishPainting,
  personFigure, waterShimmer,
} from "./paint-kit.js";

export function paintDesert(ctx, variant) {
  const rand = seededRandom(9988776);
  const twin = variant === "B";

  paintDuskSky(ctx, rand, twin);
  paintDunes(ctx, rand);
  paintOasis(ctx, rand, twin);
  paintPalm(ctx, 118, 452, 1.15, twin, true);
  paintPalm(ctx, 492, 446, 0.95, twin, false);
  paintTent(ctx, twin);
  paintCamel(ctx, 452, 404, 1, twin);
  paintSittingCamel(ctx, 516, 452);
  paintCampfire(ctx, rand, twin);
  paintTravellers(ctx, twin);
  paintForeground(ctx, rand, twin);
  finishPainting(ctx, rand, "rgba(24,10,44,0.30)");
}

function paintDuskSky(ctx, rand, twin) {
  verticalSky(ctx, [
    [0, "#141a4a"], [0.4, "#3d2c6e"], [0.68, "#a84a6e"],
    [0.86, "#e87a4e"], [1, "#ffb36b"],
  ], 600, 380);
  starField(ctx, rand, 190, 220, "#ffffff", 1.7);
  // The crescent moon (a difference: its horns flip in B).
  crescentMoon(ctx, 512, 76, 30, "#ffeec2", twin);
  sparkle(ctx, 420, 60, 6, "#ffe9c9");
  sparkle(ctx, 250, 96, 5, "#d8e8ff");
  // A shooting star (a difference: only in A).
  if (!twin) {
    const grad = ctx.createLinearGradient(96, 58, 196, 108);
    grad.addColorStop(0, "rgba(255,255,255,0)");
    grad.addColorStop(1, "rgba(255,243,207,0.95)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(96, 58);
    ctx.lineTo(196, 108);
    ctx.stroke();
    glow(ctx, 198, 109, 22, "#ffe9a3", 0.8);
    sparkle(ctx, 198, 109, 10, "#fff3cf");
  }
  // Low banded clouds catching the last light.
  for (const [x, y, w, colour] of [[120, 252, 190, "#e87a8a"], [430, 282, 230, "#d86a7a"],
    [270, 318, 300, "#f28c5e"]]) {
    ctx.globalAlpha = 0.5;
    ellipse(ctx, x, y, w / 2, 11, colour);
    ellipse(ctx, x - w / 4, y - 8, w / 4, 9, colour);
    ctx.globalAlpha = 1;
  }
}

function paintDunes(ctx, rand) {
  // Far dune ridge with a lit crest.
  ctx.fillStyle = "#8c4a52";
  ctx.beginPath();
  ctx.moveTo(0, 372);
  ctx.quadraticCurveTo(160, 318, 330, 358);
  ctx.quadraticCurveTo(480, 392, 600, 348);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,190,130,0.8)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 372);
  ctx.quadraticCurveTo(160, 318, 330, 358);
  ctx.quadraticCurveTo(480, 392, 600, 348);
  ctx.stroke();
  // Middle dune, warmer.
  const grad = ctx.createLinearGradient(0, 380, 0, 540);
  grad.addColorStop(0, "#d87a4e");
  grad.addColorStop(0.55, "#c8643c");
  grad.addColorStop(1, "#a84a34");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 428);
  ctx.quadraticCurveTo(190, 384, 380, 420);
  ctx.quadraticCurveTo(510, 444, 600, 416);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  // Wind ripples on the sand.
  ctx.strokeStyle = "rgba(255,210,160,0.35)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = rand() * 580, y = 428 + rand() * 100, len = 22 + rand() * 40;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len / 2, y - 4, x + len, y);
    ctx.stroke();
  }
  // A tiny distant caravan silhouette on the far ridge.
  ctx.fillStyle = "rgba(43,24,52,0.85)";
  for (const [x, y, s] of [[262, 344, 0.34], [298, 350, 0.3], [330, 356, 0.27]]) {
    ellipse(ctx, x, y, 17 * s * 2.4, 10 * s * 2.4, "rgba(43,24,52,0.85)");
    disc(ctx, x + 20 * s * 2.4, y - 14 * s * 2.4, 6 * s * 2.4, "rgba(43,24,52,0.85)");
    ctx.fillRect(x - 14 * s * 2.4, y + 4, 4, 13 * s * 2.4);
    ctx.fillRect(x + 10 * s * 2.4, y + 4, 4, 13 * s * 2.4);
  }
}

function paintOasis(ctx, rand, twin) {
  // The pond: a still mirror in the sand.
  ellipse(ctx, 300, 496, 168, 40, "#8c4a34");
  const grad = ctx.createLinearGradient(0, 462, 0, 536);
  grad.addColorStop(0, "#3d7d9e");
  grad.addColorStop(0.5, "#2a5e8c");
  grad.addColorStop(1, "#1d3a6e");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(300, 496, 156, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  // Moon glitter path.
  waterShimmer(ctx, rand, 470, 528, 430, ["#ffe9a3", "#9fd4ec"]);
  // Reeds and grass tufts around the shore.
  for (const [x, flip] of [[152, -1], [170, 1], [436, -1], [452, 1], [212, -1], [392, 1]]) {
    ctx.strokeStyle = "#2a7d52";
    ctx.lineWidth = 3.4;
    ctx.lineCap = "round";
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 5, 492);
      ctx.quadraticCurveTo(x + i * 7 + flip * 4, 466, x + i * 9 + flip * 9, 448 - Math.abs(i) * 4);
      ctx.stroke();
    }
    ellipse(ctx, x + flip * 9, 446, 3.4, 8, "#8a5a34", flip * 0.3);
  }
  // Lily pads; one carries a flower (a difference: pink in A,
  // white in B).
  for (const [x, y, r] of [[228, 500, 17], [330, 512, 20], [392, 492, 14], [272, 482, 12]]) {
    ellipse(ctx, x, y, r, r * 0.42, "#2a8f63");
    ellipse(ctx, x - r * 0.3, y - 2, r * 0.55, r * 0.24, "#3da874");
  }
  const flower = twin ? "#ffffff" : "#ff8ab0";
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, 330 + Math.cos(a) * 8, 506 + Math.sin(a) * 4.4, 7.4, 4.6, flower, a);
  }
  disc(ctx, 330, 506, 4.6, "#ffc95e");
  glow(ctx, 330, 506, 20, flower, 0.45);
}

function paintPalm(ctx, x, baseY, s, twin, hero) {
  ellipse(ctx, x + 14 * s, baseY + 6, 52 * s, 8 * s, "rgba(90,40,30,0.4)");
  // Curved trunk with ring marks.
  ctx.strokeStyle = "#7a5230";
  ctx.lineWidth = 13 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x + 6 * s, baseY - 90 * s, x + 34 * s, baseY - 168 * s);
  ctx.stroke();
  ctx.strokeStyle = "rgba(60,36,18,0.65)";
  ctx.lineWidth = 3 * s;
  for (let i = 1; i <= 6; i++) {
    const t = i / 7;
    const px = x + (2 * (1 - t) * t * 6 + t * t * 34) * s;
    const py = baseY - (2 * (1 - t) * t * 90 + t * t * 168) * s;
    ctx.beginPath();
    ctx.moveTo(px - 7 * s, py);
    ctx.quadraticCurveTo(px, py + 4 * s, px + 7 * s, py - 2 * s);
    ctx.stroke();
  }
  const topX = x + 34 * s, topY = baseY - 168 * s;
  // Fronds.
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (0.06 + i * 0.11);
    const len = (86 - Math.abs(i - 4) * 7) * s;
    const ex = topX + Math.cos(a) * len * 0.92;
    const ey = topY - Math.sin(a) * len * 0.52 + 26 * s;
    ctx.strokeStyle = i % 2 ? "#1f7d52" : "#2a9d63";
    ctx.lineWidth = 6.4 * s;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(topX + (ex - topX) * 0.55, topY - 34 * s, ex, ey);
    ctx.stroke();
    // Leaflets.
    ctx.lineWidth = 2.2 * s;
    for (let j = 1; j <= 4; j++) {
      const t = j / 5;
      const lx = topX + (ex - topX) * t;
      const ly = topY + (ey - topY) * t - Math.sin(t * Math.PI) * 20 * s;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + (ex > topX ? 9 : -9) * s, ly + 11 * s);
      ctx.stroke();
    }
  }
  disc(ctx, topX, topY + 4 * s, 9 * s, "#5e4030");
  // Hanging date clusters. The hero palm's cluster is a difference:
  // ripe orange in A, unripe green in B.
  const dates = hero && twin ? "#7ab84e" : "#f28c3c";
  for (const sgn of [-1, 1]) {
    const cx = topX + sgn * 17 * s, cy = topY + 20 * s;
    strokeLine(ctx, topX, topY + 4 * s, cx, cy - 8 * s, "#5e4030", 3 * s);
    for (let row = 0; row < 4; row++) {
      for (let i = 0; i < 3 - (row === 3 ? 1 : 0); i++) {
        disc(ctx, cx + (i - 1) * 8 * s + (row % 2) * 3 * s,
          cy + row * 9 * s, 5.4 * s, hero ? dates : "#f28c3c");
      }
    }
    glow(ctx, cx, cy + 12 * s, 22 * s, hero ? dates : "#f28c3c", 0.35);
  }
}

function paintTent(ctx, twin) {
  const x = 150, baseY = 458;
  ellipse(ctx, x, baseY + 6, 104, 11, "rgba(90,40,30,0.45)");
  // Striped canopy tent, open at the front.
  polygon(ctx, [[x - 96, baseY], [x + 96, baseY], [x + 58, baseY - 108],
    [x - 58, baseY - 108]], "#f2e3c8");
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 96, baseY); ctx.lineTo(x + 96, baseY);
  ctx.lineTo(x + 58, baseY - 108); ctx.lineTo(x - 58, baseY - 108);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = "#b84a52";
  for (const off of [-78, -40, 40, 78]) {
    polygon(ctx, [[x + off - 13, baseY], [x + off + 13, baseY],
      [x + off * 0.62, baseY - 108]], "#b84a52");
  }
  const shade = ctx.createLinearGradient(x - 96, 0, x + 96, 0);
  shade.addColorStop(0, "rgba(255,255,255,0.30)");
  shade.addColorStop(0.55, "rgba(255,255,255,0)");
  shade.addColorStop(1, "rgba(60,20,40,0.32)");
  ctx.fillStyle = shade;
  ctx.fillRect(x - 96, baseY - 108, 192, 108);
  ctx.restore();
  // Scalloped valance and ridge pole with a pennant (a difference:
  // teal in A, gold in B).
  for (let i = 0; i < 8; i++) {
    const vx = x - 56 + i * 16;
    ctx.fillStyle = i % 2 ? "#b84a52" : "#f2e3c8";
    ctx.beginPath();
    ctx.arc(vx + 8, baseY - 106, 8, 0, Math.PI);
    ctx.fill();
  }
  strokeLine(ctx, x - 66, baseY - 108, x + 66, baseY - 108, "#6e4a2c", 5);
  strokeLine(ctx, x, baseY - 108, x, baseY - 138, "#6e4a2c", 4);
  const flag = twin ? "#ffc95e" : "#2a9d8f";
  polygon(ctx, [[x, baseY - 138], [x + 36, baseY - 129], [x, baseY - 119]], flag);
  // Open front: warm interior, cushions and a low table.
  polygon(ctx, [[x - 34, baseY], [x + 34, baseY], [x + 20, baseY - 78],
    [x - 20, baseY - 78]], "#4a2438");
  glow(ctx, x, baseY - 36, 52, "#ffb340", 0.55);
  fillRoundRect(ctx, x - 30, baseY - 22, 24, 18, 6, "#e8544e");
  fillRoundRect(ctx, x + 8, baseY - 22, 24, 18, 6, "#2a9d8f");
  fillRoundRect(ctx, x - 14, baseY - 30, 28, 7, 3, "#8a5a34");
  disc(ctx, x, baseY - 36, 7, "#c8a03c");          // teapot
  polygon(ctx, [[x + 6, baseY - 38], [x + 15, baseY - 42], [x + 7, baseY - 33]], "#c8a03c");
  // Guy ropes and pegs.
  ctx.strokeStyle = "rgba(90,58,36,0.8)";
  ctx.lineWidth = 2.2;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + s * 88, baseY - 26);
    ctx.lineTo(x + s * 118, baseY + 2);
    ctx.stroke();
    disc(ctx, x + s * 118, baseY + 2, 3.4, "#6e4a2c");
  }
  // A patterned carpet spilling out of the tent.
  polygon(ctx, [[x - 44, baseY + 2], [x + 44, baseY + 2], [x + 58, baseY + 22],
    [x - 58, baseY + 22]], "#8c2c4e");
  polygon(ctx, [[x - 34, baseY + 5], [x + 34, baseY + 5], [x + 44, baseY + 19],
    [x - 44, baseY + 19]], "#b84a52");
  for (let i = 0; i < 5; i++) {
    disc(ctx, x - 28 + i * 14, baseY + 12, 3.4, "#ffd98a");
  }
}

function paintCamel(ctx, x, baseY, s, twin) {
  ellipse(ctx, x, baseY + 6, 78 * s, 9 * s, "rgba(90,40,30,0.45)");
  const coat = "#c89868", dark = "#a87448";
  // Legs with knobbly knees.
  ctx.strokeStyle = dark;
  ctx.lineWidth = 11 * s;
  ctx.lineCap = "round";
  for (const [lx, bend] of [[-44, -5], [-30, 6], [34, -6], [48, 5]]) {
    ctx.beginPath();
    ctx.moveTo(x + lx * s, baseY - 62 * s);
    ctx.quadraticCurveTo(x + (lx + bend) * s, baseY - 34 * s, x + (lx + bend) * s, baseY - 4 * s);
    ctx.stroke();
    ellipse(ctx, x + (lx + bend) * s, baseY - 2 * s, 8 * s, 4 * s, dark);
  }
  // Body and single hump.
  ellipse(ctx, x, baseY - 78 * s, 62 * s, 34 * s, coat);
  ellipse(ctx, x - 6 * s, baseY - 66 * s, 48 * s, 22 * s, "#dcb088");
  ctx.beginPath();
  ctx.ellipse(x - 2 * s, baseY - 108 * s, 30 * s, 26 * s, 0, Math.PI, 0);
  ctx.fillStyle = coat;
  ctx.fill();
  // Tail.
  ctx.strokeStyle = dark;
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.moveTo(x - 60 * s, baseY - 92 * s);
  ctx.quadraticCurveTo(x - 72 * s, baseY - 62 * s, x - 66 * s, baseY - 38 * s);
  ctx.stroke();
  disc(ctx, x - 66 * s, baseY - 34 * s, 6 * s, "#5e4030");
  // Saddle blanket over the hump (a difference: crimson in A,
  // teal in B).
  const blanket = twin ? "#2a9d8f" : "#c8283c";
  polygon(ctx, [[x - 34 * s, baseY - 96 * s], [x + 30 * s, baseY - 96 * s],
    [x + 38 * s, baseY - 58 * s], [x - 42 * s, baseY - 58 * s]], blanket);
  ctx.fillStyle = "#ffd98a";
  for (let i = 0; i < 5; i++) {
    disc(ctx, x + (-30 + i * 15) * s, baseY - 66 * s, 3.6 * s, "#ffd98a");
  }
  fillRoundRect(ctx, x - 40 * s, baseY - 62 * s, 76 * s, 6 * s, 3 * s, "#ffd98a");
  // Panniers.
  fillRoundRect(ctx, x - 58 * s, baseY - 88 * s, 24 * s, 30 * s, 6 * s, "#7a3b8c");
  fillRoundRect(ctx, x + 36 * s, baseY - 88 * s, 24 * s, 30 * s, 6 * s, "#2a6e9e");
  // Long neck and head, turned toward the water.
  ctx.strokeStyle = coat;
  ctx.lineWidth = 21 * s;
  ctx.beginPath();
  ctx.moveTo(x + 50 * s, baseY - 88 * s);
  ctx.quadraticCurveTo(x + 78 * s, baseY - 118 * s, x + 76 * s, baseY - 150 * s);
  ctx.stroke();
  ellipse(ctx, x + 84 * s, baseY - 156 * s, 21 * s, 13 * s, coat, 0.3);
  ellipse(ctx, x + 100 * s, baseY - 148 * s, 11 * s, 8 * s, "#dcb088", 0.3);
  disc(ctx, x + 106 * s, baseY - 151 * s, 2.6 * s, "#5e4030");
  disc(ctx, x + 80 * s, baseY - 161 * s, 3.6 * s, "#2b1c14");
  disc(ctx, x + 81.4 * s, baseY - 162.4 * s, 1.4 * s, "#ffffff");
  ellipse(ctx, x + 68 * s, baseY - 168 * s, 8 * s, 4.6 * s, dark, -0.7);
  ctx.strokeStyle = "rgba(90,58,36,0.7)";
  ctx.lineWidth = 2.4 * s;
  ctx.beginPath();
  ctx.arc(x + 98 * s, baseY - 142 * s, 6 * s, 0.15 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();
  // Bell on a collar.
  fillRoundRect(ctx, x + 62 * s, baseY - 138 * s, 26 * s, 8 * s, 4 * s, "#c8283c");
  disc(ctx, x + 76 * s, baseY - 126 * s, 6 * s, "#ffc95e");
  disc(ctx, x + 74 * s, baseY - 128 * s, 2 * s, "#ffffff");
}

function paintSittingCamel(ctx, x, baseY) {
  ellipse(ctx, x, baseY + 5, 56, 8, "rgba(90,40,30,0.45)");
  const coat = "#b88454";
  ellipse(ctx, x, baseY - 30, 48, 28, coat);
  ctx.beginPath();
  ctx.ellipse(x - 4, baseY - 54, 24, 20, 0, Math.PI, 0);
  ctx.fillStyle = coat;
  ctx.fill();
  // Folded legs.
  ellipse(ctx, x - 34, baseY - 6, 20, 8, "#a87448");
  ellipse(ctx, x + 30, baseY - 6, 20, 8, "#a87448");
  // Blanket.
  polygon(ctx, [[x - 26, baseY - 52], [x + 20, baseY - 52],
    [x + 26, baseY - 24], [x - 32, baseY - 24]], "#2a6e9e");
  for (let i = 0; i < 4; i++) disc(ctx, x - 20 + i * 14, baseY - 32, 3.2, "#ffd98a");
  // Neck up, eyes half closed in contentment.
  ctx.strokeStyle = coat;
  ctx.lineWidth = 18;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 38, baseY - 40);
  ctx.quadraticCurveTo(x + 56, baseY - 66, x + 52, baseY - 92);
  ctx.stroke();
  ellipse(ctx, x + 58, baseY - 98, 18, 11, coat, 0.3);
  ellipse(ctx, x + 72, baseY - 91, 9.4, 6.8, "#dcb088", 0.3);
  ctx.strokeStyle = "#2b1c14";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x + 54, baseY - 102, 4.4, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();
  ellipse(ctx, x + 44, baseY - 108, 7, 4, "#96683e", -0.7);
}

function paintCampfire(ctx, rand, twin) {
  const x = 300, baseY = 452;
  ellipse(ctx, x, baseY + 8, 58, 10, "rgba(90,40,30,0.5)");
  glow(ctx, x, baseY - 26, 96, "#ff9a3c", 0.55);
  // Stone ring.
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 40, baseY + 2 + Math.sin(a) * 9,
      9, 6.4, i % 2 ? "#8a7a72" : "#6e5e58");
  }
  // Logs.
  ctx.strokeStyle = "#5e4030";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  for (const [x1, y1, x2, y2] of [[-30, 4, 26, -8], [30, 4, -24, -10], [-8, 8, 14, -14]]) {
    ctx.beginPath();
    ctx.moveTo(x + x1, baseY + y1);
    ctx.lineTo(x + x2, baseY + y2);
    ctx.stroke();
  }
  // Flames, layered teardrops.
  const flame = (fx, fy, w, h, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(fx - w, fy);
    ctx.quadraticCurveTo(fx - w * 0.7, fy - h * 0.55, fx, fy - h);
    ctx.quadraticCurveTo(fx + w * 0.8, fy - h * 0.5, fx + w, fy);
    ctx.quadraticCurveTo(fx, fy + h * 0.14, fx - w, fy);
    ctx.fill();
  };
  flame(x, baseY - 4, 26, 66, "#e85e2c");
  flame(x - 4, baseY - 4, 18, 50, "#f28c3c");
  flame(x + 3, baseY - 4, 11, 36, "#ffc95e");
  flame(x, baseY - 4, 6, 22, "#fff3cf");
  // Sparks rising (seeded, same in both).
  for (let i = 0; i < 22; i++) {
    ctx.globalAlpha = 0.4 + rand() * 0.6;
    disc(ctx, x + (rand() - 0.5) * 56, baseY - 30 - rand() * 84,
      1.2 + rand() * 1.8, "#ffd98a");
  }
  ctx.globalAlpha = 1;
  // A kettle on a tripod.
  ctx.strokeStyle = "#4a3220";
  ctx.lineWidth = 4;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + s * 34, baseY + 4);
    ctx.lineTo(x + s * 6, baseY - 76);
    ctx.stroke();
  }
  strokeLine(ctx, x, baseY - 76, x, baseY - 58, "#4a3220", 3);
  ellipse(ctx, x, baseY - 46, 15, 12, "#3d3268");
  polygon(ctx, [[x + 12, baseY - 50], [x + 24, baseY - 58], [x + 14, baseY - 40]], "#3d3268");
  disc(ctx, x, baseY - 58, 4, "#c8a03c");
  // A lantern on a pole beside the fire (a difference: amber in A,
  // rose in B).
  strokeLine(ctx, 368, 462, 368, 398, "#4a3220", 4.4);
  strokeLine(ctx, 368, 398, 384, 398, "#4a3220", 4);
  const lamp = twin ? "#ff8ab0" : "#ffc95e";
  glow(ctx, 384, 416, 40, lamp, 0.7);
  fillRoundRect(ctx, 374, 402, 20, 28, 6, "#4a3220");
  fillRoundRect(ctx, 377, 405, 14, 22, 4, lamp);
  disc(ctx, 380.6, 410, 2.6, "#ffffff");
  polygon(ctx, [[372, 402], [396, 402], [384, 392]], "#4a3220");
}

function paintTravellers(ctx, twin) {
  // Two travellers by the fire; one's scarf is a difference.
  personFigure(ctx, 222, 466, 0.86, "#7a3b8c", {
    hat: "cap", hatColour: "#f2e3c8",
    scarf: twin ? "#2a9d8f" : "#e8544e",
  });
  personFigure(ctx, 428, 474, 0.8, "#2a6e9e", {
    hat: "bowler", hatColour: "#f2e3c8", scarf: "#ffd98a", flip: true,
  });
}

function paintForeground(ctx, rand, twin) {
  // Amphorae and sacks by the tent (one amphora is a difference:
  // terracotta in A, turquoise in B).
  const amphora = (x, baseY, s, colour) => {
    ellipse(ctx, x, baseY + 3, 17 * s, 4.4 * s, "rgba(90,40,30,0.45)");
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(x - 7 * s, baseY - 44 * s);
    ctx.quadraticCurveTo(x - 17 * s, baseY - 30 * s, x - 15 * s, baseY - 14 * s);
    ctx.quadraticCurveTo(x - 12 * s, baseY - 2 * s, x, baseY);
    ctx.quadraticCurveTo(x + 12 * s, baseY - 2 * s, x + 15 * s, baseY - 14 * s);
    ctx.quadraticCurveTo(x + 17 * s, baseY - 30 * s, x + 7 * s, baseY - 44 * s);
    ctx.closePath(); ctx.fill();
    fillRoundRect(ctx, x - 9 * s, baseY - 50 * s, 18 * s, 8 * s, 3 * s, colour);
    ctx.strokeStyle = colour;
    ctx.lineWidth = 4.4 * s;
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(x + sgn * 13 * s, baseY - 34 * s, 7 * s,
        sgn < 0 ? Math.PI * 0.5 : -Math.PI * 0.5,
        sgn < 0 ? Math.PI * 1.5 : Math.PI * 0.5, sgn > 0);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ellipse(ctx, x - 6 * s, baseY - 24 * s, 4 * s, 10 * s, "rgba(255,255,255,0.35)", 0.2);
    disc(ctx, x, baseY - 24 * s, 4.4 * s, "#ffd98a");
  };
  amphora(66, 496, 1, twin ? "#2a9d8f" : "#c8643c");
  amphora(102, 502, 0.78, "#8c4a6e");
  // Grain sacks.
  for (const [x, y, s] of [[252, 500, 1], [282, 506, 0.8]]) {
    ellipse(ctx, x, y, 20 * s, 15 * s, "#c8a06e");
    ellipse(ctx, x, y - 13 * s, 9 * s, 7 * s, "#dcb088");
    strokeLine(ctx, x - 8 * s, y - 10 * s, x + 8 * s, y - 10 * s, "#8a5a34", 3);
  }
  // The fennec fox, ears enormous (a difference: gone in B).
  if (!twin) {
    const x = 548, y = 512;
    ellipse(ctx, x, y + 8, 34, 6, "rgba(90,40,30,0.45)");
    ellipse(ctx, x, y, 24, 14, "#e8c49a");
    ellipse(ctx, x - 4, y + 5, 17, 9, "#f6e3c8");
    // Bushy tail.
    ctx.strokeStyle = "#e8c49a";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 20, y + 2);
    ctx.quadraticCurveTo(x - 40, y - 4, x - 44, y - 18);
    ctx.stroke();
    disc(ctx, x - 44, y - 19, 6.4, "#5e4030");
    // Head with huge ears.
    disc(ctx, x + 22, y - 12, 12, "#e8c49a");
    polygon(ctx, [[x + 12, y - 20], [x + 6, y - 46], [x + 22, y - 26]], "#e8c49a");
    polygon(ctx, [[x + 15, y - 23], [x + 11, y - 40], [x + 20, y - 27]], "#f2a8a0");
    polygon(ctx, [[x + 26, y - 22], [x + 30, y - 48], [x + 36, y - 24]], "#e8c49a");
    polygon(ctx, [[x + 28, y - 25], [x + 30, y - 42], [x + 33, y - 26]], "#f2a8a0");
    ellipse(ctx, x + 31, y - 7, 7.4, 5.4, "#f6e3c8");
    disc(ctx, x + 37, y - 9, 2.8, "#2b1c14");
    disc(ctx, x + 24, y - 14, 2.8, "#2b1c14");
    disc(ctx, x + 25, y - 15, 1.1, "#ffffff");
    disc(ctx, x + 29, y - 9.4, 2.6, "rgba(255,150,150,0.6)");
    ellipse(ctx, x + 14, y + 12, 8, 4, "#dcb088");
    ellipse(ctx, x - 12, y + 12, 8, 4, "#dcb088");
  }
  // Scattered pebbles and dry grass.
  for (let i = 0; i < 30; i++) {
    ctx.globalAlpha = 0.3 + rand() * 0.4;
    ellipse(ctx, rand() * 600, 470 + rand() * 64, 3 + rand() * 5, 2,
      "#8c5a44");
  }
  ctx.globalAlpha = 1;
}
