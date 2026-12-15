// paint-jungle.js — Level 9: "The Jungle Temple".
// A mossy stepped pyramid in a green dawn: toucan, monkey, waterfall,
// stone idol and a frog pond. Twin B changes ten details (the
// toucan's beak, the temple gem, the doorway glow, a rainbow, the
// monkey, the idol's eyes, a great flower, a butterfly, hanging
// fruit and the frog).

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, sparkle, cloud, finishPainting, hexWithAlpha,
  waterShimmer,
} from "./paint-kit.js";

export function paintJungle(ctx, variant) {
  const rand = seededRandom(1357924);
  const twin = variant === "B";

  paintJungleSky(ctx, rand);
  paintCanopy(ctx, rand);
  paintTemple(ctx, twin);
  paintWaterfall(ctx, rand, twin);
  paintPool(ctx, rand, twin);
  paintToucan(ctx, twin);
  paintMonkey(ctx, twin);
  paintIdol(ctx, twin);
  paintFlora(ctx, rand, twin);
  paintFireflies(ctx, rand);
  finishPainting(ctx, rand, "rgba(6,32,24,0.30)");
}

function paintJungleSky(ctx, rand) {
  verticalSky(ctx, [
    [0, "#0d3a4a"], [0.42, "#14635e"], [0.74, "#2a8f6e"], [1, "#7ac88a"],
  ], 600, 420);
  // Dawn glow behind the temple.
  glow(ctx, 300, 300, 260, "#ffd98a", 0.35);
  disc(ctx, 300, 318, 34, "rgba(255,233,163,0.85)");
  cloud(ctx, 110, 84, 0.72, "#b8e8d8", 0.5);
  cloud(ctx, 492, 64, 0.6, "#b8e8d8", 0.45);
  // God rays slanting through the canopy.
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const [x, w, alpha] of [[150, 54, 0.10], [300, 74, 0.13], [452, 48, 0.09]]) {
    ctx.globalAlpha = alpha;
    polygon(ctx, [[x - w / 2, 0], [x + w / 2, 0], [x + w / 2 + 130, 470],
      [x - w / 2 + 130, 470]], "#ffe9a3");
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  sparkle(ctx, 196, 120, 5.4, "#d8ffe8");
  sparkle(ctx, 428, 150, 5, "#ffe9c9");
}

function paintCanopy(ctx, rand) {
  // Layered tree crowns framing the clearing.
  const layers = [
    { y: 300, colour: "#0f4a3c", r: 74 },
    { y: 348, colour: "#145c44", r: 88 },
  ];
  for (const layer of layers) {
    for (let i = 0; i < 9; i++) {
      const x = i * 76 + (rand() - 0.5) * 30 - 20;
      if (x > 170 && x < 430 && layer.y === 300) continue; // keep temple clear
      disc(ctx, x, layer.y + (rand() - 0.5) * 26, layer.r * (0.7 + rand() * 0.45),
        layer.colour);
    }
  }
  // Hanging vines from the top corners.
  for (const [x, len, sway] of [[36, 190, 16], [82, 140, -12], [556, 176, -18],
    [512, 128, 12], [150, 96, 10], [452, 104, -10]]) {
    ctx.strokeStyle = "#1f7d52";
    ctx.lineWidth = 4.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, -6);
    ctx.quadraticCurveTo(x + sway, len * 0.55, x + sway * 0.4, len);
    ctx.stroke();
    for (let i = 1; i <= 5; i++) {
      const t = i / 6;
      const lx = x + sway * Math.sin(t * Math.PI) * 0.8;
      const ly = len * t;
      ellipse(ctx, lx + (i % 2 ? 11 : -11), ly, 13, 6,
        i % 2 ? "#2a9d63" : "#57c88a", i % 2 ? 0.6 : -0.6);
    }
  }
  // Giant leaves in the near corners.
  for (const [x, y, a, s] of [[8, 470, -0.7, 1.2], [44, 516, -0.35, 1.35],
    [592, 462, 0.7, 1.15], [560, 518, 0.35, 1.3]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.scale(s, s);
    ellipse(ctx, 0, -34, 17, 44, "#17684a");
    ellipse(ctx, -5, -38, 10, 36, "#2a9d63");
    strokeLine(ctx, 0, 6, 0, -76, "#0f4a3c", 3.4);
    ctx.restore();
  }
}

function paintTemple(ctx, twin) {
  const cx = 300, baseY = 452;
  ellipse(ctx, cx, baseY + 8, 190, 14, "rgba(6,40,30,0.5)");
  // Five mossy tiers.
  const tiers = 5;
  for (let i = 0; i < tiers; i++) {
    const w = 330 - i * 46;
    const y = baseY - i * 52;
    const h = 52;
    const stone = ["#6e7d72", "#75856f", "#7d8c6e", "#86936c", "#8f9a6a"][i];
    ctx.fillStyle = stone;
    ctx.fillRect(cx - w / 2, y - h, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.fillRect(cx - w / 2, y - h, w * 0.3, h);
    ctx.fillStyle = "rgba(20,50,36,0.35)";
    ctx.fillRect(cx + w * 0.32, y - h, w * 0.18, h);
    // Block seams.
    ctx.strokeStyle = "rgba(30,52,40,0.5)";
    ctx.lineWidth = 2;
    for (let bx = cx - w / 2 + 34; bx < cx + w / 2 - 8; bx += 42) {
      if (Math.abs(bx - cx) < 40) continue;
      ctx.beginPath();
      ctx.moveTo(bx + (i % 2) * 18, y - h + 4);
      ctx.lineTo(bx + (i % 2) * 18, y - 4);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, y - h + 2);
    ctx.lineTo(cx + w / 2, y - h + 2);
    ctx.stroke();
    // Moss and grass on each ledge.
    ctx.fillStyle = "#2a8f52";
    ctx.fillRect(cx - w / 2, y - h - 5, w, 7);
    for (let g = 0; g < 12; g++) {
      const gx = cx - w / 2 + 12 + g * ((w - 24) / 11);
      if (Math.abs(gx - cx) < 42) continue;
      polygon(ctx, [[gx - 4, y - h - 4], [gx + 4, y - h - 4],
        [gx + (g % 3 - 1) * 3, y - h - 15]], "#3da874");
    }
  }
  // Central staircase with serpent balustrades.
  for (let i = 0; i < 13; i++) {
    const y = baseY - i * 20;
    const w = 76 - i * 1.6;
    ctx.fillStyle = i % 2 ? "#93a184" : "#85936f";
    ctx.fillRect(cx - w / 2, y - 20, w, 20);
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.fillRect(cx - w / 2, y - 20, w, 4);
  }
  for (const s of [-1, 1]) {
    ctx.strokeStyle = "#5e7263";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx + s * 46, baseY + 2);
    ctx.lineTo(cx + s * 34, baseY - 252);
    ctx.stroke();
    // Serpent head at the foot of the stairs.
    ellipse(ctx, cx + s * 52, baseY - 8, 17, 12, "#5e7263", s * 0.25);
    disc(ctx, cx + s * 58, baseY - 13, 3.2, "#ffd98a");
    polygon(ctx, [[cx + s * 66, baseY - 6], [cx + s * 82, baseY - 2],
      [cx + s * 66, baseY + 2]], "#e8544e");
    for (let i = 0; i < 4; i++) {
      disc(ctx, cx + s * (44 - i * 3), baseY - 60 - i * 56, 4.6, "#3da874");
    }
  }
  // Shrine on top with the great gem (a difference: teal in A,
  // ruby in B).
  const shrineY = baseY - tiers * 52;
  ctx.fillStyle = "#7d8c6e";
  ctx.fillRect(cx - 52, shrineY - 58, 104, 58);
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.fillRect(cx - 52, shrineY - 58, 32, 58);
  polygon(ctx, [[cx - 64, shrineY - 56], [cx + 64, shrineY - 56],
    [cx, shrineY - 96]], "#5e7263");
  ctx.fillStyle = "#2a8f52";
  ctx.fillRect(cx - 64, shrineY - 60, 128, 6);
  // Carved sun face above the shrine door.
  disc(ctx, cx, shrineY - 40, 15, "#93a184");
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    strokeLine(ctx, cx + Math.cos(a) * 17, shrineY - 40 + Math.sin(a) * 17,
      cx + Math.cos(a) * 23, shrineY - 40 + Math.sin(a) * 23, "#93a184", 4);
  }
  disc(ctx, cx - 5, shrineY - 43, 2.2, "#2c4638");
  disc(ctx, cx + 5, shrineY - 43, 2.2, "#2c4638");
  ctx.strokeStyle = "#2c4638";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx, shrineY - 37, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // The gem in its socket on the shrine roof.
  const gem = twin ? "#e83a4e" : "#2ae0c8";
  glow(ctx, cx, shrineY - 104, 44, gem, 0.75);
  polygon(ctx, [[cx, shrineY - 126], [cx + 15, shrineY - 106],
    [cx, shrineY - 84], [cx - 15, shrineY - 106]], gem);
  polygon(ctx, [[cx, shrineY - 126], [cx + 15, shrineY - 106],
    [cx, shrineY - 106]], "rgba(255,255,255,0.55)");
  fillRoundRect(ctx, cx - 17, shrineY - 90, 34, 8, 3, "#c8a03c");
  // The doorway at the stair foot (a difference: firelight in A,
  // cool teal glow in B).
  const doorGlow = twin ? "#2ae0c8" : "#ffb340";
  glow(ctx, cx, baseY - 30, 62, doorGlow, 0.65);
  ctx.fillStyle = "#1d2c24";
  ctx.beginPath();
  ctx.moveTo(cx - 24, baseY);
  ctx.lineTo(cx - 24, baseY - 44);
  ctx.quadraticCurveTo(cx, baseY - 66, cx + 24, baseY - 44);
  ctx.lineTo(cx + 24, baseY);
  ctx.closePath(); ctx.fill();
  const inner = ctx.createLinearGradient(0, baseY - 60, 0, baseY);
  inner.addColorStop(0, hexWithAlpha(doorGlow, 0.95));
  inner.addColorStop(1, hexWithAlpha(doorGlow, 0.35));
  ctx.fillStyle = inner;
  ctx.beginPath();
  ctx.moveTo(cx - 17, baseY);
  ctx.lineTo(cx - 17, baseY - 42);
  ctx.quadraticCurveTo(cx, baseY - 58, cx + 17, baseY - 42);
  ctx.lineTo(cx + 17, baseY);
  ctx.closePath(); ctx.fill();
  // Torches flanking the door.
  for (const s of [-1, 1]) {
    strokeLine(ctx, cx + s * 40, baseY, cx + s * 40, baseY - 40, "#5e4030", 5);
    glow(ctx, cx + s * 40, baseY - 52, 30, "#ff9a3c", 0.7);
    polygon(ctx, [[cx + s * 40 - 8, baseY - 40], [cx + s * 40 + 8, baseY - 40],
      [cx + s * 40, baseY - 68]], "#f28c3c");
    polygon(ctx, [[cx + s * 40 - 4.4, baseY - 40], [cx + s * 40 + 4.4, baseY - 40],
      [cx + s * 40, baseY - 58]], "#ffe9a3");
  }
  // Hanging fruit cluster on a vine by the shrine (a difference:
  // red fruit in A, golden in B).
  ctx.strokeStyle = "#1f7d52";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(392, 96);
  ctx.quadraticCurveTo(402, 160, 394, 196);
  ctx.stroke();
  ellipse(ctx, 382, 140, 15, 7, "#2a9d63", -0.6);
  ellipse(ctx, 408, 168, 15, 7, "#57c88a", 0.6);
  const fruit = twin ? "#ffc95e" : "#e83a4e";
  for (const [fx, fy] of [[394, 206], [380, 218], [408, 218], [387, 232],
    [401, 232], [394, 244]]) {
    disc(ctx, fx, fy, 9.4, fruit);
    disc(ctx, fx - 3, fy - 3.4, 2.8, "rgba(255,255,255,0.8)");
  }
  glow(ctx, 394, 224, 36, fruit, 0.35);
}

function paintWaterfall(ctx, rand, twin) {
  // Falls spilling from the right cliff into the pool.
  const x = 486;
  // Cliff rocks.
  for (const [rx, ry, rr] of [[520, 300, 62], [556, 356, 58], [512, 402, 52],
    [566, 428, 48]]) {
    disc(ctx, rx, ry, rr, "#4a5e52");
    disc(ctx, rx - rr * 0.3, ry - rr * 0.34, rr * 0.55, "#5e7263");
    ellipse(ctx, rx - rr * 0.2, ry - rr * 0.72, rr * 0.62, rr * 0.24, "#2a8f52");
  }
  // The falling sheet.
  const grad = ctx.createLinearGradient(x - 26, 0, x + 26, 0);
  grad.addColorStop(0, "rgba(160,225,245,0.55)");
  grad.addColorStop(0.5, "rgba(230,250,255,0.95)");
  grad.addColorStop(1, "rgba(160,225,245,0.55)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(x - 24, 268);
  ctx.quadraticCurveTo(x - 30, 380, x - 34, 472);
  ctx.lineTo(x + 34, 472);
  ctx.quadraticCurveTo(x + 28, 380, x + 24, 268);
  ctx.closePath(); ctx.fill();
  // Streaks in the water.
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const sx = x - 20 + i * 7 + (rand() - 0.5) * 3;
    ctx.beginPath();
    ctx.moveTo(sx, 282 + rand() * 30);
    ctx.quadraticCurveTo(sx - 3, 380, sx - 5, 462);
    ctx.stroke();
  }
  // Source stream at the top and foam at the foot.
  ellipse(ctx, x, 266, 40, 11, "#b8ecf8");
  for (let i = 0; i < 16; i++) {
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    disc(ctx, x + (rand() - 0.5) * 84, 468 + rand() * 16, 3 + rand() * 6,
      "#ffffff");
  }
  ctx.globalAlpha = 1;
  // Mist.
  for (const [mx, my, mr] of [[452, 452, 30], [522, 446, 36], [488, 430, 26]]) {
    ctx.globalAlpha = 0.32;
    ellipse(ctx, mx, my, mr, mr * 0.42, "#e8fbff");
  }
  ctx.globalAlpha = 1;
  // A rainbow in the mist (a difference: only in B).
  if (twin) {
    const bands = ["#ff6e5e", "#ffb36b", "#ffe9a3", "#7ae0a0", "#63b8e0", "#c8a8ff"];
    ctx.lineCap = "round";
    bands.forEach((colour, i) => {
      ctx.strokeStyle = hexWithAlpha(colour, 0.8);
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(486, 470, 118 - i * 8, Math.PI * 1.08, Math.PI * 1.72);
      ctx.stroke();
    });
  }
}

function paintPool(ctx, rand, twin) {
  // The jungle pool across the foreground.
  const grad = ctx.createLinearGradient(0, 452, 0, 540);
  grad.addColorStop(0, "#1f7d7a");
  grad.addColorStop(1, "#0f4a52");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 478);
  ctx.quadraticCurveTo(200, 458, 400, 472);
  ctx.quadraticCurveTo(520, 480, 600, 470);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  waterShimmer(ctx, rand, 478, 536, 486, ["#b8ecf8", "#7ae0c8"]);
  // Stepping stones to the temple.
  for (const [x, y, rx] of [[300, 486, 34], [296, 512, 42], [304, 534, 50]]) {
    ellipse(ctx, x, y, rx, rx * 0.3, "#6e7d72");
    ellipse(ctx, x - rx * 0.24, y - 3, rx * 0.6, rx * 0.18, "#93a184");
  }
  // Lily pads and the frog (a difference: gone in B).
  for (const [x, y, r] of [[150, 508, 24], [206, 492, 17], [412, 512, 20]]) {
    ellipse(ctx, x, y, r, r * 0.4, "#2a8f52");
    ellipse(ctx, x - r * 0.3, y - 2, r * 0.55, r * 0.22, "#3da874");
  }
  if (!twin) {
    const x = 150, y = 500;
    ellipse(ctx, x, y, 17, 12, "#57c84e");
    ellipse(ctx, x, y + 5, 12, 7, "#d8f2b8");
    disc(ctx, x - 9, y - 11, 6.4, "#57c84e");
    disc(ctx, x + 9, y - 11, 6.4, "#57c84e");
    disc(ctx, x - 9, y - 12, 3.6, "#ffffff");
    disc(ctx, x + 9, y - 12, 3.6, "#ffffff");
    disc(ctx, x - 9, y - 12, 2, "#14281c");
    disc(ctx, x + 9, y - 12, 2, "#14281c");
    ctx.strokeStyle = "#2a6e34";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x, y - 2, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    disc(ctx, x - 13, y - 3, 3.4, "rgba(255,150,150,0.65)");
    disc(ctx, x + 13, y - 3, 3.4, "rgba(255,150,150,0.65)");
    ellipse(ctx, x - 17, y + 7, 8, 4.4, "#3da84e", 0.4);
    ellipse(ctx, x + 17, y + 7, 8, 4.4, "#3da84e", -0.4);
  }
  // Koi gliding under the surface.
  for (const [x, y, colour, flip] of [[238, 520, "#f28c3c", 1], [368, 528, "#ffffff", -1]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    ctx.globalAlpha = 0.8;
    ellipse(ctx, 0, 0, 17, 6, colour);
    polygon(ctx, [[-15, 0], [-26, -7], [-26, 7]], colour);
    disc(ctx, 10, -1.6, 1.8, "#14281c");
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function paintToucan(ctx, twin) {
  // A toucan on a branch, left. Its beak is a difference: sunset
  // orange in A, rose pink in B.
  const x = 104, y = 196;
  ctx.strokeStyle = "#5e4030";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-8, y + 52);
  ctx.quadraticCurveTo(70, y + 34, 168, y + 44);
  ctx.stroke();
  ellipse(ctx, 158, y + 36, 20, 8, "#2a9d63", 0.5);
  ellipse(ctx, 30, y + 30, 17, 7, "#57c88a", -0.5);
  // Tail feathers.
  polygon(ctx, [[x - 16, y + 6], [x - 30, y + 62], [x - 8, y + 64],
    [x + 2, y + 12]], "#1d2c3e");
  polygon(ctx, [[x - 8, y + 10], [x - 16, y + 58], [x - 2, y + 58],
    [x + 6, y + 14]], "#2a9d8f");
  // Body: black back, white bib.
  ellipse(ctx, x, y, 27, 34, "#1d2c3e", 0.22);
  ellipse(ctx, x + 12, y + 4, 17, 25, "#ffffff", 0.22);
  ellipse(ctx, x - 12, y + 8, 13, 24, "#2a9d8f", 0.4);   // wing
  ellipse(ctx, x - 14, y + 2, 8, 15, "#57c8a8", 0.4);
  // Head.
  disc(ctx, x + 14, y - 34, 19, "#1d2c3e");
  ellipse(ctx, x + 20, y - 28, 12, 14, "#ffffff", 0.2);
  // The great beak.
  const beak = twin ? "#ff5ea8" : "#f28c3c";
  polygon(ctx, [[x + 26, y - 48], [x + 88, y - 30], [x + 84, y - 18],
    [x + 28, y - 26]], beak);
  polygon(ctx, [[x + 28, y - 26], [x + 84, y - 18], [x + 70, y - 8],
    [x + 28, y - 14]], twin ? "#e83a7a" : "#e86a2c");
  disc(ctx, x + 80, y - 24, 5.4, "#c8283c");
  ctx.strokeStyle = "rgba(90,40,20,0.55)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x + 30, y - 25);
  ctx.quadraticCurveTo(x + 58, y - 20, x + 82, y - 19);
  ctx.stroke();
  // Eye with a blue eye-ring.
  disc(ctx, x + 20, y - 38, 6.4, "#63b8e0");
  disc(ctx, x + 20, y - 38, 3.6, "#14281c");
  disc(ctx, x + 21.4, y - 39.4, 1.4, "#ffffff");
  // Feet gripping the branch.
  ctx.strokeStyle = "#8aa8b8";
  ctx.lineWidth = 4;
  for (const fx of [x - 4, x + 12]) {
    ctx.beginPath();
    ctx.moveTo(fx, y + 30);
    ctx.lineTo(fx, y + 42);
    ctx.stroke();
    for (const toe of [-7, 0, 7]) {
      ctx.beginPath();
      ctx.moveTo(fx, y + 42);
      ctx.lineTo(fx + toe, y + 48);
      ctx.stroke();
    }
  }
}

function paintMonkey(ctx, twin) {
  // A monkey swinging from a vine, right of the shrine (a
  // difference: gone in B, vine and all).
  if (twin) return;
  const x = 452, y = 176;
  ctx.strokeStyle = "#1f7d52";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 26, -6);
  ctx.quadraticCurveTo(x + 34, 70, x + 18, y - 52);
  ctx.stroke();
  ellipse(ctx, x + 40, 62, 15, 7, "#2a9d63", 0.6);
  ellipse(ctx, x + 14, 96, 13, 6, "#57c88a", -0.6);
  // Tail curling.
  ctx.strokeStyle = "#8a5a3c";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 14, y + 26);
  ctx.quadraticCurveTo(x - 52, y + 34, x - 48, y - 2);
  ctx.quadraticCurveTo(x - 45, y - 26, x - 28, y - 22);
  ctx.stroke();
  // Body and belly.
  ellipse(ctx, x, y + 8, 24, 30, "#8a5a3c");
  ellipse(ctx, x + 3, y + 14, 16, 21, "#e8c49a");
  // Arm up to the vine, arm down holding a banana.
  ctx.strokeStyle = "#8a5a3c";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x + 14, y - 12);
  ctx.quadraticCurveTo(x + 26, y - 34, x + 18, y - 54);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 8);
  ctx.quadraticCurveTo(x - 34, y + 12, x - 30, y + 32);
  ctx.stroke();
  disc(ctx, x + 18, y - 56, 7, "#e8c49a");
  disc(ctx, x - 30, y + 34, 7, "#e8c49a");
  // Banana.
  ctx.strokeStyle = "#ffd94e";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x - 38, y + 26);
  ctx.quadraticCurveTo(x - 30, y + 48, x - 12, y + 50);
  ctx.stroke();
  ctx.strokeStyle = "#f2b83c";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 38, y + 26);
  ctx.quadraticCurveTo(x - 30, y + 48, x - 12, y + 50);
  ctx.stroke();
  // Legs dangling.
  ctx.strokeStyle = "#8a5a3c";
  ctx.lineWidth = 10;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + s * 12, y + 32);
    ctx.quadraticCurveTo(x + s * 22, y + 52, x + s * 16, y + 68);
    ctx.stroke();
    ellipse(ctx, x + s * 16, y + 71, 8, 5, "#e8c49a");
  }
  // Head: ears, face, grin.
  disc(ctx, x - 20, y - 30, 9, "#8a5a3c");
  disc(ctx, x + 20, y - 30, 9, "#8a5a3c");
  disc(ctx, x - 20, y - 30, 4.6, "#e8c49a");
  disc(ctx, x + 20, y - 30, 4.6, "#e8c49a");
  disc(ctx, x, y - 32, 21, "#8a5a3c");
  ellipse(ctx, x, y - 27, 15.4, 14, "#f2d8b0");
  disc(ctx, x - 6.4, y - 36, 3, "#2b1c14");
  disc(ctx, x + 6.4, y - 36, 3, "#2b1c14");
  disc(ctx, x - 5.2, y - 37.2, 1.2, "#ffffff");
  disc(ctx, x + 7.6, y - 37.2, 1.2, "#ffffff");
  ellipse(ctx, x, y - 20, 9, 6.4, "#e8c49a");
  ctx.strokeStyle = "#8a5a3c";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(x, y - 22, 6.4, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  disc(ctx, x - 12, y - 24, 3.6, "rgba(255,150,150,0.55)");
  disc(ctx, x + 12, y - 24, 3.6, "rgba(255,150,150,0.55)");
}

function paintIdol(ctx, twin) {
  // A mossy stone idol left of the pool; its eyes glow in A and
  // sleep in B.
  const x = 92, baseY = 472;
  ellipse(ctx, x, baseY + 6, 56, 9, "rgba(6,40,30,0.5)");
  // Plinth and body.
  fillRoundRect(ctx, x - 44, baseY - 18, 88, 18, 5, "#5e7263");
  fillRoundRect(ctx, x - 36, baseY - 96, 72, 80, 12, "#6e7d72");
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fillRect(x - 36, baseY - 96, 24, 80);
  // Belly spiral carving.
  ctx.strokeStyle = "rgba(30,52,40,0.6)";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 5; a += 0.24) {
    const r = 2 + a * 2.6;
    const px = x + Math.cos(a) * r, py = baseY - 44 + Math.sin(a) * r * 0.82;
    if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  // Arms resting on knees.
  ctx.strokeStyle = "#6e7d72";
  ctx.lineWidth = 15;
  ctx.lineCap = "round";
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + s * 34, baseY - 84);
    ctx.quadraticCurveTo(x + s * 48, baseY - 52, x + s * 34, baseY - 26);
    ctx.stroke();
    disc(ctx, x + s * 34, baseY - 24, 9, "#7d8c7a");
  }
  // Head with a leafy crown.
  fillRoundRect(ctx, x - 30, baseY - 146, 60, 54, 14, "#75856f");
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fillRect(x - 30, baseY - 146, 20, 54);
  for (let i = 0; i < 7; i++) {
    const lx = x - 30 + i * 10;
    ellipse(ctx, lx, baseY - 152 - (i % 2) * 6, 11, 6,
      i % 2 ? "#2a9d63" : "#57c88a", (i - 3) * 0.32);
  }
  // Brow, nose, mouth.
  fillRoundRect(ctx, x - 24, baseY - 132, 48, 9, 4.4, "#5e7263");
  polygon(ctx, [[x - 6, baseY - 118], [x + 6, baseY - 118],
    [x + 8, baseY - 102], [x - 8, baseY - 102]], "#5e7263");
  ctx.strokeStyle = "#3d5244";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(x, baseY - 100, 11, 0.18 * Math.PI, 0.82 * Math.PI);
  ctx.stroke();
  // The eyes.
  for (const s of [-1, 1]) {
    if (twin) {
      ctx.strokeStyle = "#3d5244";
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.arc(x + s * 14, baseY - 120, 6.4, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
    } else {
      glow(ctx, x + s * 14, baseY - 118, 20, "#7ae0c8", 0.85);
      disc(ctx, x + s * 14, baseY - 118, 5.6, "#b8ffe8");
      disc(ctx, x + s * 14, baseY - 118, 2.6, "#0f4a3c");
    }
  }
  // Moss patches and a tiny flower in its ear.
  ellipse(ctx, x - 26, baseY - 70, 12, 8, "rgba(42,143,82,0.75)", 0.4);
  ellipse(ctx, x + 24, baseY - 34, 10, 7, "rgba(42,143,82,0.75)", -0.4);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    disc(ctx, x + 32 + Math.cos(a) * 5, baseY - 138 + Math.sin(a) * 5, 4, "#ff8ab0");
  }
  disc(ctx, x + 32, baseY - 138, 3, "#ffd98a");
}

function paintFlora(ctx, rand, twin) {
  // Ferns and broad leaves along the pool edge.
  for (const [x, s] of [[196, 1], [252, 0.8], [356, 0.9], [428, 0.75]]) {
    for (let i = -3; i <= 3; i++) {
      ctx.strokeStyle = i % 2 ? "#1f7d52" : "#2a9d63";
      ctx.lineWidth = 4.4 * s;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, 484);
      ctx.quadraticCurveTo(x + i * 11 * s, 456 * 1, x + i * 17 * s,
        484 - (44 - Math.abs(i) * 6) * s);
      ctx.stroke();
    }
  }
  // The great flower right of the pool (a difference: pink in A,
  // violet in B).
  const fx = 516, fy = 500;
  ctx.strokeStyle = "#1f7d52";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(fx, 540);
  ctx.quadraticCurveTo(fx - 8, fy + 26, fx, fy + 8);
  ctx.stroke();
  ellipse(ctx, fx - 22, fy + 30, 20, 8, "#2a9d63", -0.5);
  ellipse(ctx, fx + 22, fy + 36, 18, 7.4, "#57c88a", 0.5);
  const petal = twin ? "#9a5fd0" : "#ff6ea8";
  const petalDark = twin ? "#7a3b8c" : "#e83a7a";
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ellipse(ctx, fx + Math.cos(a) * 21, fy + Math.sin(a) * 15, 17, 10,
      i % 2 ? petal : petalDark, a);
  }
  disc(ctx, fx, fy, 12, "#ffd94e");
  disc(ctx, fx, fy, 7.4, "#f2a541");
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    disc(ctx, fx + Math.cos(a) * 9, fy + Math.sin(a) * 9, 1.8, "#b86a1e");
  }
  glow(ctx, fx, fy, 44, petal, 0.4);
  // Smaller blooms scattered about.
  for (const [x, y, colour] of [[180, 452, "#ff8ab0"], [420, 458, "#ffd98a"],
    [64, 500, "#c8a8ff"], [330, 462, "#ff8ab0"]]) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      disc(ctx, x + Math.cos(a) * 6.4, y + Math.sin(a) * 6.4, 5, colour);
    }
    disc(ctx, x, y, 3.6, "#ffd94e");
  }
  // The butterfly (a difference: blue in A, orange in B).
  const bx = 196, by = 262;
  const wing = twin ? "#f28c3c" : "#4ea8ff";
  const wingDark = twin ? "#e86a2c" : "#2a6ed8";
  glow(ctx, bx, by, 34, wing, 0.45);
  ellipse(ctx, bx - 15, by - 9, 16, 10, wing, -0.55);
  ellipse(ctx, bx + 15, by - 9, 16, 10, wing, 0.55);
  ellipse(ctx, bx - 12, by + 9, 12, 8, wingDark, 0.5);
  ellipse(ctx, bx + 12, by + 9, 12, 8, wingDark, -0.5);
  disc(ctx, bx - 16, by - 10, 4, "rgba(255,255,255,0.85)");
  disc(ctx, bx + 16, by - 10, 4, "rgba(255,255,255,0.85)");
  ellipse(ctx, bx, by, 4.4, 14, "#2b2140");
  disc(ctx, bx, by - 15, 4.6, "#2b2140");
  ctx.strokeStyle = "#2b2140";
  ctx.lineWidth = 2;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(bx, by - 18);
    ctx.quadraticCurveTo(bx + s * 10, by - 30, bx + s * 16, by - 30);
    ctx.stroke();
    disc(ctx, bx + s * 16, by - 30, 2.6, wing);
  }
  // Dotted flight trail.
  for (let i = 1; i <= 5; i++) {
    ctx.globalAlpha = 0.55 - i * 0.09;
    disc(ctx, bx - i * 17, by + 14 + Math.sin(i * 1.6) * 9, 2.6, "#ffffff");
  }
  ctx.globalAlpha = 1;
  // Grass tufts (seeded).
  for (let i = 0; i < 40; i++) {
    const x = rand() * 600, y = 452 + rand() * 26;
    ctx.strokeStyle = "rgba(87,200,138,0.8)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4 + rand() * 8, y - 10 - rand() * 9);
    ctx.stroke();
  }
}

function paintFireflies(ctx, rand) {
  for (let i = 0; i < 34; i++) {
    const x = rand() * 600, y = 180 + rand() * 300;
    ctx.globalAlpha = 0.35 + rand() * 0.6;
    glow(ctx, x, y, 9, "#d8ffb8", 0.7);
    disc(ctx, x, y, 1.8, "#f2ffd8");
  }
  ctx.globalAlpha = 1;
}
