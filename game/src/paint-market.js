// paint-market.js — Level 2: "The Lantern Market".
// A night market under strings of festoon lights: three stalls piled
// with jars, fruit and lanterns, rooftops behind, a cat on the awning.
// Twin B changes ten details (the moon, one lantern, a stall sign,
// an awning stripe, a jar of fruit, a balloon, the cat's tail, the
// top bowl, a bolt of cloth and the crate of pears).

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, starField, sparkle, crescentMoon, fullMoon,
  festoonLights, windowPane, sittingCat, finishPainting,
} from "./paint-kit.js";

export function paintMarket(ctx, variant) {
  const rand = seededRandom(777001);
  const twin = variant === "B";

  paintNightSky(ctx, rand, twin);
  paintRooftops(ctx, rand);
  paintFestoonCanopy(ctx, rand);
  paintStall(ctx, { x: 30, w: 176, awning: ["#e8544e", "#f6ecd9"], name: "left" }, twin, rand);
  paintStall(ctx, { x: 222, w: 180, awning: ["#1f8a7d", "#f2e3c8"], name: "centre" }, twin, rand);
  paintStall(ctx, { x: 418, w: 156, awning: ["#7a4a9e", "#f2d8e8"], name: "right" }, twin, rand);
  paintGround(ctx, rand, twin);
  paintMarketDetails(ctx, twin, rand);
  finishPainting(ctx, rand, "rgba(6,4,28,0.34)");
}

function paintNightSky(ctx, rand, twin) {
  verticalSky(ctx, [
    [0, "#120e38"], [0.45, "#241a56"], [0.78, "#3d2568"], [1, "#59306e"],
  ]);
  starField(ctx, rand, 130, 240, "#ffffff", 1.7);
  // The moon (a difference: full in A, crescent in B).
  if (twin) crescentMoon(ctx, 520, 70, 27, "#ffeec2", false);
  else fullMoon(ctx, 520, 70, 26);
  sparkle(ctx, 448, 52, 7);
  sparkle(ctx, 96, 66, 6, "#d8e8ff");
  sparkle(ctx, 300, 40, 5, "#ffe9c9");
}

function paintRooftops(ctx, rand) {
  const blocks = [
    { x: -8, y: 150, w: 110, h: 210, c: "#1d1748" },
    { x: 96, y: 118, w: 92, h: 242, c: "#241b54" },
    { x: 404, y: 128, w: 96, h: 232, c: "#201850" },
    { x: 498, y: 162, w: 110, h: 198, c: "#1a1444" },
    { x: 196, y: 168, w: 210, h: 192, c: "#2a1e5e" },
  ];
  for (const b of blocks) {
    ctx.fillStyle = b.c;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    polygon(ctx, [[b.x - 4, b.y + 2], [b.x + b.w + 4, b.y + 2], [b.x + b.w / 2, b.y - 30]], "#150f38");
    // A scatter of lit windows, same in both twins (seeded).
    for (let wy = b.y + 22; wy < b.y + b.h - 24; wy += 34) {
      for (let wx = b.x + 14; wx < b.x + b.w - 16; wx += 30) {
        if (rand() > 0.42) windowPane(ctx, wx, wy, 11, 15, rand() > 0.35);
      }
    }
  }
  // Chimneys and a water tower silhouette.
  ctx.fillStyle = "#150f38";
  ctx.fillRect(128, 84, 14, 30);
  ctx.fillRect(446, 94, 13, 28);
  polygon(ctx, [[250, 138], [292, 138], [284, 104], [258, 104]], "#1d1748");
  polygon(ctx, [[254, 106], [288, 106], [271, 84]], "#150f38");
  strokeLine(ctx, 258, 138, 252, 168, "#150f38", 4);
  strokeLine(ctx, 284, 138, 290, 168, "#150f38", 4);
}

function paintFestoonCanopy(ctx, rand) {
  const palette = ["#ffc95e", "#ff8a7a", "#7ae0c8", "#ffd98a", "#c8a8ff"];
  festoonLights(ctx, -6, 196, 300, 168, 34, 13, palette, rand);
  festoonLights(ctx, 300, 168, 606, 200, 34, 13, palette, rand);
  festoonLights(ctx, -6, 252, 606, 238, 40, 19, palette, rand);
}

function paintStall(ctx, stall, twin, rand) {
  const { x, w } = stall;
  const counterY = 430, awningY = 292;
  // Posts and back curtain.
  ctx.fillStyle = "#2e1e4e";
  ctx.fillRect(x + 8, awningY + 26, w - 16, counterY - awningY - 20);
  const curtain = ctx.createLinearGradient(0, awningY, 0, counterY);
  curtain.addColorStop(0, "rgba(255,180,100,0.20)");
  curtain.addColorStop(1, "rgba(255,140,90,0.05)");
  ctx.fillStyle = curtain;
  ctx.fillRect(x + 8, awningY + 26, w - 16, counterY - awningY - 20);
  for (const px of [x + 4, x + w - 10]) {
    ctx.fillStyle = "#4a3220";
    ctx.fillRect(px, awningY - 6, 6, 196);
  }
  // Striped awning with a scalloped hem. On the centre stall one
  // stripe changes colour in twin B (a difference).
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i;
    let colour = stall.awning[i % 2];
    if (stall.name === "centre" && twin && i === 5) colour = "#e8544e";
    polygon(ctx, [
      [sx, awningY - 34], [sx + w / stripes + 1, awningY - 34],
      [sx + w / stripes + 7, awningY + 16], [sx - 6, awningY + 16],
    ], colour);
    disc(ctx, sx + w / stripes / 2, awningY + 16, w / stripes / 2, colour);
  }
  ctx.fillStyle = "rgba(30,16,60,0.22)";
  ctx.fillRect(x - 6, awningY + 14, w + 12, 5);
  // Counter with a cloth front.
  fillRoundRect(ctx, x - 2, counterY, w + 4, 18, 4, "#6e4a3a");
  ctx.fillStyle = stall.awning[0];
  ctx.fillRect(x + 6, counterY + 18, w - 12, 44);
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  for (let i = 0; i < 6; i++) ctx.fillRect(x + 14 + i * ((w - 28) / 6), counterY + 18, 7, 44);
  paintGoods(ctx, stall, twin, rand);
}

function paintGoods(ctx, stall, twin, rand) {
  const { x, w } = stall;
  const shelfY = 392, counterY = 430;
  // Back shelf of jars and bottles.
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(x + 16, shelfY + 26, w - 32, 5);
  for (let i = 0; i < 6; i++) {
    const jx = x + 26 + i * ((w - 52) / 5);
    const colours = ["#e88a5e", "#7ae0c8", "#ffc95e", "#ff8ab0", "#a8c8ff", "#c8e88a"];
    fillRoundRect(ctx, jx - 8, shelfY - 2, 16, 28, 5, colours[(i + x) % colours.length]);
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.fillRect(jx - 5, shelfY + 2, 4, 18);
    fillRoundRect(ctx, jx - 6, shelfY - 8, 12, 7, 2, "#5e3a2c");
  }
  if (stall.name === "left") {
    // The big fruit jar (a difference: oranges in A, plums in B).
    fillRoundRect(ctx, x + 34, counterY - 52, 40, 52, 9, "rgba(200,230,255,0.30)");
    const fruit = twin ? "#8a4a9e" : "#f28c3c";
    for (const [fx, fy] of [[-11, -12], [2, -16], [12, -10], [-6, -26], [8, -28], [0, -38]]) {
      disc(ctx, x + 54 + fx, counterY + fy, 8.5, fruit);
      disc(ctx, x + 51 + fx, counterY + fy - 3, 2.6, "rgba(255,255,255,0.55)");
    }
    fillRoundRect(ctx, x + 42, counterY - 60, 24, 9, 3, "#b84a52");
    paintFruitPyramid(ctx, x + 118, counterY, "#e8544e");
    paintFruitPyramid(ctx, x + 150, counterY, "#ffc95e");
  } else if (stall.name === "centre") {
    // Steaming dumpling baskets.
    for (const bx of [x + 44, x + 92]) {
      fillRoundRect(ctx, bx - 24, counterY - 22, 48, 22, 5, "#c8a060");
      fillRoundRect(ctx, bx - 24, counterY - 34, 48, 13, 6, "#deb878");
      ctx.strokeStyle = "rgba(255,246,230,0.85)";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      for (const off of [-12, 2, 14]) {
        ctx.beginPath();
        ctx.moveTo(bx + off, counterY - 42);
        ctx.bezierCurveTo(bx + off - 6, counterY - 56, bx + off + 7, counterY - 62, bx + off, counterY - 78);
        ctx.stroke();
      }
    }
    // Stacked bowls. The top bowl is a difference: coral in A,
    // violet in B.
    for (let i = 0; i < 3; i++) {
      const bowlColours = ["#2a9d8f", "#e8e3d8", twin ? "#9a5fd0" : "#e8544e"];
      ellipse(ctx, x + 142, counterY - 8 - i * 11, 20 - i * 2, 7, bowlColours[i]);
      ellipse(ctx, x + 142, counterY - 10 - i * 11, 15 - i * 2, 4.4, "rgba(255,255,255,0.35)");
    }
  } else {
    // Bolts of cloth and a vase of paper flowers. One bolt is a
    // difference: sea-green in A, pink in B.
    const cloth = ["#e8547a", twin ? "#ff8ab0" : "#2a9d8f", "#ffc95e", "#7a5ea8"];
    for (let i = 0; i < 4; i++) {
      fillRoundRect(ctx, x + 24 + i * 17, counterY - 46 + (i % 2) * 6, 14, 46 - (i % 2) * 6, 4, cloth[i]);
      ctx.fillStyle = "rgba(255,255,255,0.28)";
      ctx.fillRect(x + 27 + i * 17, counterY - 46 + (i % 2) * 6, 3.4, 46 - (i % 2) * 6);
    }
    polygon(ctx, [[x + 112, counterY], [x + 134, counterY], [x + 128, counterY - 30], [x + 118, counterY - 30]], "#3d6e9e");
    for (const [fx, fy, c] of [[-14, -52, "#ff8ab0"], [0, -62, "#ffc95e"], [14, -50, "#ff8a7a"], [-6, -42, "#c8a8ff"], [8, -40, "#7ae0c8"]]) {
      strokeLine(ctx, x + 123, counterY - 28, x + 123 + fx, counterY + fy + 8, "#2e6e4e", 2.2);
      disc(ctx, x + 123 + fx, counterY + fy, 7.5, c);
      disc(ctx, x + 123 + fx, counterY + fy, 3, "#fff3cf");
    }
  }
  // Hanging paper lanterns under each awning.
  for (let i = 0; i < 3; i++) {
    const lx = x + 34 + i * ((w - 68) / 2);
    let colour = ["#ff8a7a", "#ffc95e", "#7ae0c8"][(i + (x > 300 ? 1 : 0)) % 3];
    // One lantern on the left stall changes colour in twin B.
    if (stall.name === "left" && i === 1) colour = twin ? "#63b8e0" : "#ff6e5e";
    strokeLine(ctx, lx, 306, lx, 322, "rgba(20,14,46,0.9)", 1.8);
    glow(ctx, lx, 340, 30, colour, 0.55);
    ellipse(ctx, lx, 340, 15, 18, colour);
    ctx.strokeStyle = "rgba(90,30,40,0.45)";
    ctx.lineWidth = 1.4;
    for (const k of [-0.55, 0, 0.55]) {
      ctx.beginPath();
      ctx.ellipse(lx, 340, Math.abs(15 * k) + 2, 18, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    fillRoundRect(ctx, lx - 6, 319, 12, 5, 2, "#5e3a2c");
    strokeLine(ctx, lx, 358, lx, 368, "#ffc95e", 2.4);
  }
}

function paintFruitPyramid(ctx, cx, baseY, colour) {
  const rows = [4, 3, 2, 1];
  rows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      const fx = cx + (i - (count - 1) / 2) * 17;
      const fy = baseY - 8 - row * 14;
      disc(ctx, fx, fy, 8.6, colour);
      disc(ctx, fx - 3, fy - 3, 2.6, "rgba(255,255,255,0.6)");
    }
  });
  ellipse(ctx, cx, baseY + 1, 38, 5, "#8a5f3a");
}

function paintGround(ctx, rand, twin) {
  const grad = ctx.createLinearGradient(0, 478, 0, 540);
  grad.addColorStop(0, "#33245e");
  grad.addColorStop(1, "#191038");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 478, 600, 62);
  // Cobblestones catching the lantern light.
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 15; i++) {
      const x = 16 + i * 40 + (row % 2) * 18 + (rand() - 0.5) * 6;
      const y = 490 + row * 14;
      ellipse(ctx, x, y, 17, 5.5, `rgba(150,130,220,${0.10 + rand() * 0.14})`);
    }
  }
  for (const x of [118, 312, 496]) {
    glow(ctx, x, 496, 74, "#ffb36b", 0.20);
  }
  // Crates and sacks in front of the stalls.
  fillRoundRect(ctx, 196, 486, 34, 30, 3, "#8a5f3a");
  strokeLine(ctx, 196, 486, 230, 516, "#5e3f24", 3);
  strokeLine(ctx, 230, 486, 196, 516, "#5e3f24", 3);
  ellipse(ctx, 428, 502, 20, 15, "#a8885e");
  ellipse(ctx, 428, 488, 11, 6, "#bf9c6e");
  fillRoundRect(ctx, 36, 492, 30, 26, 3, "#7a5228");
  // The crate by the left stall is a difference: green pears in A,
  // red apples in B.
  paintFruitPyramid(ctx, 51, 494, twin ? "#e8544e" : "#7ae0a0");
}

function paintMarketDetails(ctx, twin, rand) {
  // Centre stall sign (a difference: a moon in A, a star in B).
  fillRoundRect(ctx, 276, 196, 72, 44, 9, "#241a4e");
  ctx.strokeStyle = "#ffc95e";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(280, 200, 64, 36, 7);
  ctx.stroke();
  glow(ctx, 312, 218, 26, "#ffc95e", 0.5);
  if (twin) sparkle(ctx, 312, 218, 15, "#ffe9a3");
  else crescentMoon(ctx, 312, 218, 13, "#ffe9a3", false);
  strokeLine(ctx, 288, 196, 282, 176, "rgba(20,14,46,0.9)", 2);
  strokeLine(ctx, 336, 196, 342, 176, "rgba(20,14,46,0.9)", 2);

  // Balloon bunch tied to the left stall (a difference: the coral
  // balloon is missing in twin B).
  const balloons = [
    { x: 44, y: 238, c: "#7ae0c8" },
    { x: 70, y: 224, c: "#ffc95e" },
    { x: 58, y: 258, c: "#c8a8ff" },
  ];
  if (!twin) balloons.push({ x: 88, y: 246, c: "#ff6e5e" });
  for (const b of balloons) {
    ctx.strokeStyle = "rgba(240,230,255,0.65)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(64, 330);
    ctx.quadraticCurveTo(b.x + 6, (b.y + 330) / 2, b.x, b.y + 20);
    ctx.stroke();
    glow(ctx, b.x, b.y, 24, b.c, 0.35);
    ellipse(ctx, b.x, b.y, 16, 20, b.c);
    ellipse(ctx, b.x - 5, b.y - 7, 5, 8, "rgba(255,255,255,0.55)");
    polygon(ctx, [[b.x - 3, b.y + 20], [b.x + 3, b.y + 20], [b.x, b.y + 25]], b.c);
  }

  // The market cat on the right awning (a difference: tail curled
  // round its paws in A, tail up in B).
  ellipse(ctx, 522, 262, 24, 5, "rgba(0,0,0,0.35)");
  sittingCat(ctx, 522, 248, 0.95, "#3a2a66", twin);
  disc(ctx, 518.5, 231, 2, "#7ae0c8");
  disc(ctx, 525.5, 231, 2, "#7ae0c8");

  // Fireflies / dust motes drifting in the lantern light.
  for (let i = 0; i < 26; i++) {
    ctx.globalAlpha = 0.25 + rand() * 0.55;
    disc(ctx, rand() * 600, 210 + rand() * 280, 1.5, "#ffe9a3");
  }
  ctx.globalAlpha = 1;
}
