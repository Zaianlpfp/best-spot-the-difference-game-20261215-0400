// paint-autumn.js — Level 12: "The Autumn Camp".
// A tent and campfire under copper trees, string lights, an owl and
// a fox in a scarf. Twin B changes ten details (the moon's horns, a
// canopy blob, the owl's eyes, the hanging lantern, the tent flag,
// the kettle, the guitar, the pumpkin's glow, the fox's scarf and a
// mushroom cap).

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, starField, sparkle, crescentMoon, festoonLights,
  finishPainting, personFigure,
} from "./paint-kit.js";

export function paintAutumn(ctx, variant) {
  const rand = seededRandom(7771113);
  const twin = variant === "B";

  paintDuskSky(ctx, rand, twin);
  paintHills(ctx, rand);
  paintTrees(ctx, rand, twin);
  paintStringLights(ctx, rand, twin);
  paintTent(ctx, twin);
  paintCampfire(ctx, rand, twin);
  paintCampers(ctx);
  paintFox(ctx, twin);
  paintForeground(ctx, rand, twin);
  paintFallingLeaves(ctx, rand);
  finishPainting(ctx, rand, "rgba(36,14,40,0.30)");
}

function paintDuskSky(ctx, rand, twin) {
  verticalSky(ctx, [
    [0, "#241a52"], [0.42, "#5e2c5e"], [0.72, "#b84a52"], [1, "#e87a4e"],
  ], 600, 380);
  starField(ctx, rand, 170, 210, "#ffffff", 1.7);
  // The crescent moon (a difference: its horns flip in B).
  crescentMoon(ctx, 96, 78, 27, "#ffeec2", twin);
  sparkle(ctx, 250, 64, 6, "#ffe9c9");
  sparkle(ctx, 512, 96, 5.4, "#d8e8ff");
  // Banded dusk clouds.
  for (const [x, y, w, colour] of [[330, 150, 260, "#8c4a72"],
    [150, 216, 220, "#a85a62"], [470, 238, 240, "#c86a5e"]]) {
    ctx.globalAlpha = 0.5;
    ellipse(ctx, x, y, w / 2, 12, colour);
    ellipse(ctx, x - w / 4, y - 9, w / 4, 10, colour);
    ctx.globalAlpha = 1;
  }
}

function paintHills(ctx, rand) {
  // Far ridge in plum, nearer hill in deep rust.
  ctx.fillStyle = "#4a2c52";
  ctx.beginPath();
  ctx.moveTo(0, 372);
  ctx.quadraticCurveTo(170, 322, 340, 360);
  ctx.quadraticCurveTo(490, 392, 600, 350);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  // Pine silhouettes on the ridge.
  for (let i = 0; i < 18; i++) {
    const x = 10 + i * 34 + (rand() - 0.5) * 12;
    const h = 40 + rand() * 34;
    polygon(ctx, [[x - h * 0.24, 396], [x + h * 0.24, 396], [x, 396 - h]],
      "#38224a");
  }
  const grad = ctx.createLinearGradient(0, 396, 0, 540);
  grad.addColorStop(0, "#8c4a34");
  grad.addColorStop(0.55, "#7a3c2c");
  grad.addColorStop(1, "#5e2c28");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 436);
  ctx.quadraticCurveTo(200, 404, 400, 430);
  ctx.quadraticCurveTo(520, 444, 600, 428);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  // Leaf litter speckle.
  const litter = ["#e87a3c", "#c85a2c", "#f2a541", "#a84a34"];
  for (let i = 0; i < 130; i++) {
    ctx.globalAlpha = 0.4 + rand() * 0.55;
    ellipse(ctx, rand() * 600, 438 + rand() * 98, 4.4, 2.4,
      litter[i % litter.length], rand() * 3);
  }
  ctx.globalAlpha = 1;
}

function paintTrees(ctx, rand, twin) {
  // Two great autumn trees framing the camp. One canopy blob of the
  // left tree is a difference: copper red in A, gold in B.
  paintAutumnTree(ctx, 84, 512, 1.18, twin);
  paintAutumnTree(ctx, 522, 508, 1.05, false);
  paintAutumnTree(ctx, 196, 470, 0.62, false);
  paintAutumnTree(ctx, 420, 466, 0.56, false);
  // The owl on the right tree's branch; its eyes are a difference:
  // wide open in A, shut in B.
  paintOwl(ctx, twin);
}

function paintAutumnTree(ctx, x, baseY, s, hero) {
  ellipse(ctx, x, baseY + 6, 74 * s, 10 * s, "rgba(40,16,24,0.45)");
  // Gnarled trunk and branches.
  ctx.strokeStyle = "#4a2c24";
  ctx.lineCap = "round";
  ctx.lineWidth = 20 * s;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x - 6 * s, baseY - 90 * s, x + 4 * s, baseY - 168 * s);
  ctx.stroke();
  ctx.lineWidth = 11 * s;
  for (const [bx, by, cx2, cy2] of [[-58, -216, -30, -196], [62, -224, 34, -200],
    [-26, -252, -12, -222], [30, -258, 16, -228]]) {
    ctx.beginPath();
    ctx.moveTo(x + 4 * s, baseY - 160 * s);
    ctx.quadraticCurveTo(x + cx2 * s, baseY + cy2 * s, x + bx * s, baseY + by * s);
    ctx.stroke();
  }
  // Roots.
  ctx.lineWidth = 9 * s;
  for (const sgn of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x, baseY - 16 * s);
    ctx.quadraticCurveTo(x + sgn * 26 * s, baseY - 4 * s, x + sgn * 42 * s, baseY + 2);
    ctx.stroke();
  }
  // Canopy of copper blobs.
  const blobs = [
    [0, -262, 58, "#c85a2c"], [-56, -232, 46, "#e87a3c"], [58, -238, 48, "#d86a34"],
    [-30, -282, 42, "#f28c3c"], [34, -286, 40, "#b84a34"], [0, -226, 44, "#e86a3c"],
    [-72, -196, 34, "#a84a34"], [74, -200, 36, "#f2a541"],
  ];
  blobs.forEach(([bx, by, br, colour], i) => {
    const fill = hero && i === 1 ? "#ffc95e" : colour;
    disc(ctx, x + bx * s, baseY + by * s, br * s, fill);
  });
  blobs.forEach(([bx, by, br], i) => {
    const fill = hero && i === 1 ? "#ffe9a3" : "#f2a541";
    disc(ctx, x + (bx - 12) * s, baseY + (by - 12) * s, br * 0.55 * s,
      i % 2 ? fill : "#e87a3c");
  });
  // Hanging acorns and a few late apples.
  for (const [ax, ay] of [[-44, -196], [40, -206], [-8, -188], [64, -172]]) {
    disc(ctx, x + ax * s, baseY + ay * s, 5.4 * s, "#c8283c");
    disc(ctx, x + (ax - 1.8) * s, baseY + (ay - 2) * s, 1.8 * s, "#ffffff");
  }
}

function paintOwl(ctx, twin) {
  const x = 470, y = 196;
  // Branch.
  ctx.strokeStyle = "#4a2c24";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(402, y + 44);
  ctx.quadraticCurveTo(462, y + 30, 540, y + 40);
  ctx.stroke();
  ellipse(ctx, 528, y + 28, 17, 8, "#e87a3c", 0.5);
  ellipse(ctx, 420, y + 30, 14, 7, "#c85a2c", -0.5);
  // Body and belly.
  ellipse(ctx, x, y, 27, 34, "#7a5238");
  ellipse(ctx, x, y + 10, 18, 23, "#e8d4ae");
  // Wing with feather scallops.
  ellipse(ctx, x - 20, y + 6, 12, 24, "#5e4030", 0.24);
  ctx.strokeStyle = "rgba(232,212,174,0.6)";
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x - 20, y - 2 + i * 13, 7, 0.2 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }
  // Ear tufts and face disc.
  polygon(ctx, [[x - 20, y - 28], [x - 26, y - 48], [x - 8, y - 36]], "#7a5238");
  polygon(ctx, [[x + 20, y - 28], [x + 26, y - 48], [x + 8, y - 36]], "#7a5238");
  ellipse(ctx, x, y - 22, 23, 19, "#e8d4ae");
  // The eyes.
  for (const s of [-1, 1]) {
    if (twin) {
      ctx.strokeStyle = "#4a2c24";
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.arc(x + s * 10, y - 24, 6.4, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
    } else {
      glow(ctx, x + s * 10, y - 25, 18, "#ffc95e", 0.65);
      disc(ctx, x + s * 10, y - 25, 7.4, "#ffc95e");
      disc(ctx, x + s * 10, y - 25, 4, "#241a14");
      disc(ctx, x + s * 10 + 1.6, y - 27, 1.6, "#ffffff");
    }
  }
  polygon(ctx, [[x - 5, y - 16], [x + 5, y - 16], [x, y - 8]], "#f28c3c");
  disc(ctx, x - 16, y - 14, 3.8, "rgba(255,150,150,0.55)");
  disc(ctx, x + 16, y - 14, 3.8, "rgba(255,150,150,0.55)");
  // Feet gripping the branch.
  ctx.strokeStyle = "#f2a541";
  ctx.lineWidth = 4;
  for (const fx of [x - 10, x + 10]) {
    for (const toe of [-6, 0, 6]) {
      ctx.beginPath();
      ctx.moveTo(fx, y + 32);
      ctx.lineTo(fx + toe, y + 40);
      ctx.stroke();
    }
  }
}

function paintStringLights(ctx, rand, twin) {
  // Festoon lights between the trees, with one great paper lantern
  // at the centre (a difference: amber in A, teal in B).
  const palette = ["#ffc95e", "#ff8a7a", "#ffd98a", "#ff8ab0"];
  festoonLights(ctx, 128, 268, 292, 238, 30, 8, palette, rand);
  festoonLights(ctx, 308, 238, 478, 262, 30, 8, palette, rand);
  strokeLine(ctx, 300, 232, 300, 252, "rgba(20,16,46,0.85)", 3);
  const lantern = twin ? "#2ae0c8" : "#ffb340";
  glow(ctx, 300, 282, 62, lantern, 0.7);
  ellipse(ctx, 300, 282, 27, 31, lantern);
  ctx.strokeStyle = "rgba(90,44,24,0.55)";
  ctx.lineWidth = 2.4;
  for (const off of [-16, -8, 0, 8, 16]) {
    ctx.beginPath();
    ctx.ellipse(300, 282, Math.abs(off) + 4, 31, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ellipse(ctx, 300, 282, 27, 31, "rgba(255,255,255,0.0)");
  fillRoundRect(ctx, 288, 248, 24, 8, 3.4, "#6e3a24");
  fillRoundRect(ctx, 288, 308, 24, 8, 3.4, "#6e3a24");
  // Tassel.
  ctx.strokeStyle = "#c8403c";
  ctx.lineWidth = 3;
  for (const off of [-7, 0, 7]) {
    ctx.beginPath();
    ctx.moveTo(300 + off * 0.4, 316);
    ctx.lineTo(300 + off, 336);
    ctx.stroke();
  }
  disc(ctx, 300, 320, 4.4, "#c8403c");
}

function paintTent(ctx, twin) {
  // The tent, left of the fire, glowing from inside. Its flag is a
  // difference: teal in A, gold in B.
  const x = 190, baseY = 486;
  ellipse(ctx, x, baseY + 8, 116, 12, "rgba(40,16,24,0.5)");
  // Dome tent body.
  ctx.fillStyle = "#e87a3c";
  ctx.beginPath();
  ctx.moveTo(x - 104, baseY);
  ctx.quadraticCurveTo(x - 100, baseY - 118, x, baseY - 132);
  ctx.quadraticCurveTo(x + 100, baseY - 118, x + 104, baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.20)";
  ctx.beginPath();
  ctx.moveTo(x - 104, baseY);
  ctx.quadraticCurveTo(x - 100, baseY - 118, x - 20, baseY - 128);
  ctx.quadraticCurveTo(x - 52, baseY - 70, x - 48, baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(90,32,24,0.30)";
  ctx.beginPath();
  ctx.moveTo(x + 104, baseY);
  ctx.quadraticCurveTo(x + 100, baseY - 118, x + 44, baseY - 124);
  ctx.quadraticCurveTo(x + 72, baseY - 64, x + 66, baseY);
  ctx.closePath(); ctx.fill();
  // Seam arcs and a round window.
  ctx.strokeStyle = "rgba(140,60,28,0.65)";
  ctx.lineWidth = 3;
  for (const off of [-56, 56]) {
    ctx.beginPath();
    ctx.moveTo(x + off, baseY);
    ctx.quadraticCurveTo(x + off * 0.9, baseY - 92, x, baseY - 130);
    ctx.stroke();
  }
  glow(ctx, x - 62, baseY - 74, 34, "#ffc95e", 0.6);
  disc(ctx, x - 62, baseY - 74, 17, "#ffe9a3");
  ctx.strokeStyle = "#8c4a24";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x - 62, baseY - 74, 17, 0, Math.PI * 2); ctx.stroke();
  strokeLine(ctx, x - 79, baseY - 74, x - 45, baseY - 74, "#8c4a24", 3);
  strokeLine(ctx, x - 62, baseY - 91, x - 62, baseY - 57, "#8c4a24", 3);
  // Open door flap with warm light spilling out.
  glow(ctx, x + 16, baseY - 44, 66, "#ffb340", 0.65);
  ctx.fillStyle = "#5e2c1c";
  ctx.beginPath();
  ctx.moveTo(x - 22, baseY);
  ctx.quadraticCurveTo(x - 18, baseY - 84, x + 14, baseY - 92);
  ctx.quadraticCurveTo(x + 46, baseY - 84, x + 50, baseY);
  ctx.closePath(); ctx.fill();
  const inner = ctx.createLinearGradient(0, baseY - 92, 0, baseY);
  inner.addColorStop(0, "#ffe9a3");
  inner.addColorStop(1, "#f28c3c");
  ctx.fillStyle = inner;
  ctx.beginPath();
  ctx.moveTo(x - 13, baseY);
  ctx.quadraticCurveTo(x - 10, baseY - 76, x + 14, baseY - 84);
  ctx.quadraticCurveTo(x + 38, baseY - 76, x + 41, baseY);
  ctx.closePath(); ctx.fill();
  // Rolled flap and sleeping bag silhouette inside.
  polygon(ctx, [[x + 41, baseY], [x + 38, baseY - 76], [x + 58, baseY - 60],
    [x + 62, baseY]], "#c85a2c");
  ellipse(ctx, x + 12, baseY - 10, 24, 10, "#2a6e9e");
  disc(ctx, x - 6, baseY - 16, 8, "#f2c49b");
  // Flag on the tent pole.
  strokeLine(ctx, x, baseY - 130, x, baseY - 164, "#4a3220", 4);
  const flag = twin ? "#ffc95e" : "#2a9d8f";
  polygon(ctx, [[x, baseY - 164], [x + 38, baseY - 154], [x, baseY - 143]], flag);
  // Guy ropes and pegs.
  ctx.strokeStyle = "rgba(240,220,190,0.8)";
  ctx.lineWidth = 2.4;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + s * 96, baseY - 40);
    ctx.lineTo(x + s * 128, baseY + 4);
    ctx.stroke();
    disc(ctx, x + s * 128, baseY + 4, 3.6, "#c8a03c");
  }
  // Backpack and boots by the door.
  fillRoundRect(ctx, x + 74, baseY - 44, 36, 44, 12, "#2a6e9e");
  fillRoundRect(ctx, x + 80, baseY - 34, 24, 20, 8, "#63b8e0");
  fillRoundRect(ctx, x + 84, baseY - 52, 16, 12, 5, "#e8544e");
  for (const bx of [x + 52, x + 70]) {
    fillRoundRect(ctx, bx, baseY - 16, 13, 16, 4, "#5e4030");
    fillRoundRect(ctx, bx - 2, baseY - 5, 19, 6, 3, "#4a3220");
  }
}

function paintCampfire(ctx, rand, twin) {
  const x = 352, baseY = 492;
  ellipse(ctx, x, baseY + 10, 76, 12, "rgba(40,16,24,0.55)");
  glow(ctx, x, baseY - 34, 118, "#ff9a3c", 0.6);
  // Log seats either side.
  for (const [lx, flip] of [[x - 92, -1], [x + 92, 1]]) {
    fillRoundRect(ctx, lx - 44, baseY - 16, 88, 20, 9, "#6e4a2c");
    fillRoundRect(ctx, lx - 44, baseY - 16, 88, 8, 4, "#8a5f3a");
    disc(ctx, lx + flip * 44, baseY - 6, 10, "#c8a06e");
    disc(ctx, lx + flip * 44, baseY - 6, 5.6, "#e8d4ae");
  }
  // Stone ring and logs.
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 48, baseY + 4 + Math.sin(a) * 10,
      10, 7, i % 2 ? "#8a7a72" : "#6e5e58");
  }
  ctx.strokeStyle = "#4a2c1c";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  for (const [x1, y1, x2, y2] of [[-34, 6, 30, -10], [34, 6, -28, -12],
    [-10, 10, 16, -16]]) {
    ctx.beginPath();
    ctx.moveTo(x + x1, baseY + y1);
    ctx.lineTo(x + x2, baseY + y2);
    ctx.stroke();
  }
  const flame = (fx, fy, w, h, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(fx - w, fy);
    ctx.quadraticCurveTo(fx - w * 0.7, fy - h * 0.55, fx, fy - h);
    ctx.quadraticCurveTo(fx + w * 0.8, fy - h * 0.5, fx + w, fy);
    ctx.quadraticCurveTo(fx, fy + h * 0.14, fx - w, fy);
    ctx.fill();
  };
  flame(x, baseY - 2, 30, 76, "#e85e2c");
  flame(x - 5, baseY - 2, 21, 58, "#f28c3c");
  flame(x + 4, baseY - 2, 13, 42, "#ffc95e");
  flame(x, baseY - 2, 7, 26, "#fff3cf");
  for (let i = 0; i < 24; i++) {
    ctx.globalAlpha = 0.4 + rand() * 0.6;
    disc(ctx, x + (rand() - 0.5) * 64, baseY - 36 - rand() * 96,
      1.3 + rand() * 1.9, "#ffd98a");
  }
  ctx.globalAlpha = 1;
  // Marshmallow sticks.
  for (const s of [-1, 1]) {
    strokeLine(ctx, x + s * 78, baseY - 30, x + s * 26, baseY - 52,
      "#a8743c", 3.4);
    fillRoundRect(ctx, x + s * 26 - 8, baseY - 62, 16, 13, 5,
      s < 0 ? "#ffffff" : "#f2d8a8");
  }
  // The kettle on the stones (a difference: crimson in A, blue in B).
  const kx = x + 66, ky = baseY + 2;
  const kettle = twin ? "#2a6ed8" : "#c8283c";
  ellipse(ctx, kx, ky - 14, 19, 15, kettle);
  ellipse(ctx, kx - 6, ky - 20, 9, 7, "rgba(255,255,255,0.4)");
  polygon(ctx, [[kx + 15, ky - 20], [kx + 30, ky - 30], [kx + 18, ky - 8]], kettle);
  ctx.strokeStyle = kettle;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(kx, ky - 24, 14, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  disc(ctx, kx, ky - 30, 4.6, "#4a3220");
  // Steam curl.
  ctx.strokeStyle = "rgba(255,250,240,0.8)";
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(kx + 28, ky - 34);
  ctx.bezierCurveTo(kx + 20, ky - 48, kx + 36, ky - 56, kx + 28, ky - 72);
  ctx.stroke();
  // The guitar leaning on the log seat (a difference: warm wood in
  // A, teal in B).
  const gx = x - 130, gy = baseY + 12;
  const body = twin ? "#2a9d8f" : "#c87a34";
  ctx.save();
  ctx.translate(gx, gy);
  ctx.rotate(0.30);
  ctx.scale(0.78, 0.78);
  ellipse(ctx, 0, -26, 24, 28, body);
  ellipse(ctx, 0, -52, 18, 20, body);
  ellipse(ctx, -7, -34, 11, 16, "rgba(255,255,255,0.28)");
  disc(ctx, 0, -46, 9.4, "#3d2416");
  ctx.strokeStyle = "rgba(60,32,16,0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -46, 12, 0, Math.PI * 2); ctx.stroke();
  fillRoundRect(ctx, -4.4, -112, 8.8, 48, 3, "#6e4a2c");
  fillRoundRect(ctx, -7, -128, 14, 19, 4, "#5e4030");
  for (let i = 0; i < 3; i++) {
    disc(ctx, -9.4, -122 + i * 6.4, 2.4, "#c8ccd8");
    disc(ctx, 9.4, -122 + i * 6.4, 2.4, "#c8ccd8");
  }
  ctx.strokeStyle = "rgba(255,243,207,0.85)";
  ctx.lineWidth = 1.3;
  for (const off of [-3, 0, 3]) {
    ctx.beginPath();
    ctx.moveTo(off, -126);
    ctx.lineTo(off, -22);
    ctx.stroke();
  }
  fillRoundRect(ctx, -13, -30, 26, 6, 3, "#3d2416");
  ctx.restore();
}

function paintCampers(ctx) {
  // Two campers on the log seats, mugs in hand.
  personFigure(ctx, 288, 494, 0.78, "#2a6e9e", {
    hat: "bobble", hatColour: "#e8544e", scarf: "#ffd98a",
  });
  personFigure(ctx, 446, 494, 0.74, "#7a3b8c", {
    hat: "bobble", hatColour: "#7ae0c8", scarf: "#ff8ab0", flip: true,
  });
}

function paintFox(ctx, twin) {
  // The fox sitting by the fire in a scarf (a difference: teal in
  // A, rose in B).
  const x = 512, baseY = 516;
  ellipse(ctx, x, baseY + 6, 52, 8, "rgba(40,16,24,0.5)");
  // Great bushy tail curled round.
  ctx.strokeStyle = "#e87a3c";
  ctx.lineWidth = 21;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 26, baseY - 12);
  ctx.quadraticCurveTo(x + 58, baseY - 4, x + 44, baseY + 4);
  ctx.quadraticCurveTo(x + 20, baseY + 10, x - 6, baseY + 4);
  ctx.stroke();
  disc(ctx, x - 10, baseY + 3, 10.4, "#fff3e0");
  // Sitting body, white chest.
  ellipse(ctx, x, baseY - 34, 27, 36, "#e87a3c");
  ellipse(ctx, x - 8, baseY - 28, 16, 26, "#fff3e0");
  ellipse(ctx, x - 16, baseY - 4, 15, 8, "#d86a34");
  ellipse(ctx, x + 14, baseY - 4, 15, 8, "#d86a34");
  disc(ctx, x - 24, baseY - 2, 6.4, "#4a2c24");
  disc(ctx, x + 22, baseY - 2, 6.4, "#4a2c24");
  // Head with tall ears and a pointed muzzle.
  disc(ctx, x - 4, baseY - 82, 23, "#e87a3c");
  polygon(ctx, [[x - 24, baseY - 94], [x - 30, baseY - 126], [x - 8, baseY - 104]],
    "#e87a3c");
  polygon(ctx, [[x - 21, baseY - 98], [x - 25, baseY - 118], [x - 12, baseY - 104]],
    "#4a2c24");
  polygon(ctx, [[x + 8, baseY - 104], [x + 18, baseY - 128], [x + 22, baseY - 96]],
    "#e87a3c");
  polygon(ctx, [[x + 11, baseY - 103], [x + 17, baseY - 119], [x + 19, baseY - 99]],
    "#4a2c24");
  polygon(ctx, [[x - 20, baseY - 74], [x - 46, baseY - 64], [x - 18, baseY - 58]],
    "#fff3e0");
  disc(ctx, x - 45, baseY - 64, 5, "#2b1c14");
  disc(ctx, x - 14, baseY - 86, 3.8, "#2b1c14");
  disc(ctx, x - 12.6, baseY - 87.6, 1.5, "#ffffff");
  disc(ctx, x - 20, baseY - 76, 4.2, "rgba(255,150,150,0.6)");
  ctx.strokeStyle = "rgba(120,60,50,0.85)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(x - 32, baseY - 62, 6, 0.15 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();
  // The scarf.
  const scarf = twin ? "#ff5ea8" : "#2a9d8f";
  fillRoundRect(ctx, x - 24, baseY - 66, 42, 13, 6.4, scarf);
  polygon(ctx, [[x + 6, baseY - 54], [x + 20, baseY - 54], [x + 18, baseY - 22],
    [x + 4, baseY - 26]], scarf);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.fillRect(x + 5, baseY - 34, 14, 4.4);
  glow(ctx, x - 2, baseY - 58, 30, scarf, 0.35);
}

function paintForeground(ctx, rand, twin) {
  // The pumpkin, left foreground; its carved face glows in A and
  // sleeps in B.
  const px = 64, py = 506;
  ellipse(ctx, px, py + 22, 48, 8, "rgba(40,16,24,0.5)");
  ellipse(ctx, px, py, 40, 31, "#e87a2c");
  ctx.strokeStyle = "rgba(160,80,24,0.7)";
  ctx.lineWidth = 3.4;
  for (const off of [-24, -12, 12, 24]) {
    ctx.beginPath();
    ctx.ellipse(px + off * 0.4, py, Math.abs(off) * 0.72 + 8, 30, 0,
      -Math.PI * 0.42, Math.PI * 0.42, off < 0);
    ctx.stroke();
  }
  ellipse(ctx, px - 13, py - 12, 15, 10, "rgba(255,205,140,0.65)", -0.4);
  ctx.strokeStyle = "#2a7d52";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(px, py - 29);
  ctx.quadraticCurveTo(px + 4, py - 42, px + 14, py - 44);
  ctx.stroke();
  const face = twin ? "#7a3c1c" : "#ffe9a3";
  if (!twin) glow(ctx, px, py + 2, 46, "#ffb340", 0.7);
  polygon(ctx, [[px - 20, py - 12], [px - 6, py - 12], [px - 13, py - 24]], face);
  polygon(ctx, [[px + 6, py - 12], [px + 20, py - 12], [px + 13, py - 24]], face);
  polygon(ctx, [[px - 4, py - 2], [px + 4, py - 2], [px, py - 10]], face);
  ctx.fillStyle = face;
  ctx.beginPath();
  ctx.moveTo(px - 24, py + 8);
  ctx.quadraticCurveTo(px, py + 26, px + 24, py + 8);
  ctx.lineTo(px + 16, py + 8);
  ctx.lineTo(px + 10, py + 16);
  ctx.lineTo(px + 2, py + 9);
  ctx.lineTo(px - 6, py + 16);
  ctx.lineTo(px - 14, py + 9);
  ctx.closePath(); ctx.fill();
  // A smaller pumpkin beside it.
  ellipse(ctx, 122, 522, 24, 18, "#d86a34");
  ellipse(ctx, 114, 514, 9, 6, "rgba(255,205,140,0.6)", -0.4);
  strokeLine(ctx, 122, 505, 128, 496, "#2a7d52", 5);
  // Mushrooms by the right tree; the big cap is a difference: red
  // in A, violet in B.
  const mushroom = (x, baseY, s, cap) => {
    fillRoundRect(ctx, x - 6 * s, baseY - 26 * s, 12 * s, 26 * s, 5 * s,
      "#f6e3c8");
    ctx.fillStyle = cap;
    ctx.beginPath();
    ctx.ellipse(x, baseY - 24 * s, 24 * s, 16 * s, 0, Math.PI, 0);
    ctx.closePath(); ctx.fill();
    for (const [dx, dy, r] of [[-11, -32, 4], [2, -38, 4.6], [12, -29, 3.4]]) {
      disc(ctx, x + dx * s, baseY + dy * s, r * s, "rgba(255,255,255,0.9)");
    }
  };
  mushroom(556, 532, 1.05, twin ? "#9a5fd0" : "#e83a4e");
  mushroom(520, 536, 0.68, "#e87a3c");
  mushroom(584, 538, 0.56, "#f2a541");
  // Scattered stones.
  for (let i = 0; i < 16; i++) {
    ctx.globalAlpha = 0.35 + rand() * 0.4;
    ellipse(ctx, rand() * 600, 486 + rand() * 48, 4 + rand() * 7, 3,
      "#6e5a66");
  }
  ctx.globalAlpha = 1;
}

function paintFallingLeaves(ctx, rand) {
  const colours = ["#e87a3c", "#f2a541", "#c85a2c", "#ffc95e"];
  for (let i = 0; i < 52; i++) {
    ctx.globalAlpha = 0.45 + rand() * 0.55;
    ellipse(ctx, rand() * 600, 90 + rand() * 430, 5.4, 3,
      colours[i % colours.length], rand() * 3);
  }
  ctx.globalAlpha = 1;
}
