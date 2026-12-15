// paint-aquarium.js — Level 4: "The Coral Aquarium".
// A sunlit reef: a spotted turtle cruising over staghorn coral, a
// brass-helmet diver trailing bubbles, jellyfish, a seahorse holding
// the kelp, and a treasure chest spilling gold on the sand. Twin B
// quietly changes ten details (shell spots, jellyfish, clownfish,
// coral, the chest gem, the clam, the seahorse, the bubbles, the
// starfish and one angelfish).

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, sparkle, finishPainting, hexWithAlpha, bubble,
  kelpStrand, coralBranch, starfish, fishShape,
} from "./paint-kit.js";

export function paintAquarium(ctx, variant) {
  const rand = seededRandom(1357911);
  const twin = variant === "B";

  paintWater(ctx, rand);
  paintDistantReef(ctx, rand);
  paintSand(ctx, rand);
  paintBackKelp(ctx);
  paintCoralGarden(ctx, twin, rand);
  paintTreasureChest(ctx, twin);
  paintClamAndStarfish(ctx, twin);
  paintAngelfishTrio(ctx, twin);
  paintTurtle(ctx, twin);
  paintJellyfish(ctx, twin);
  paintSeahorse(ctx, twin);
  paintDiver(ctx, twin, rand);
  paintPlankton(ctx, rand);
  finishPainting(ctx, rand, "rgba(2,24,44,0.34)");
}

function paintWater(ctx, rand) {
  verticalSky(ctx, [
    [0, "#2a9db8"], [0.3, "#177a9c"], [0.62, "#0d5a80"], [1, "#073a5e"],
  ]);
  // Sunbeams slanting down from the surface.
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const [x, w, a] of [[70, 54, 0.13], [190, 78, 0.16], [330, 60, 0.12], [452, 84, 0.15], [548, 44, 0.10]]) {
    const grad = ctx.createLinearGradient(x, 0, x + 90, 470);
    grad.addColorStop(0, `rgba(190,240,255,${a})`);
    grad.addColorStop(1, "rgba(190,240,255,0)");
    polygon(ctx, [[x, 0], [x + w, 0], [x + w + 120, 470], [x + 96, 470]], grad);
  }
  ctx.restore();
  // Bright ripples on the surface far above.
  for (let i = 0; i < 30; i++) {
    const x = rand() * 600, y = 6 + rand() * 26;
    ctx.globalAlpha = 0.25 + rand() * 0.5;
    strokeLine(ctx, x, y, x + 14 + rand() * 30, y, "#d8f6ff", 2.2);
  }
  ctx.globalAlpha = 1;
}

function paintDistantReef(ctx, rand) {
  // Far reef silhouettes in blue haze, left and right.
  polygon(ctx, [[0, 470], [0, 330], [44, 296], [96, 330], [128, 392], [140, 470]], "rgba(10,64,96,0.75)");
  polygon(ctx, [[600, 470], [600, 318], [552, 282], [500, 322], [472, 396], [462, 470]], "rgba(9,58,90,0.75)");
  polygon(ctx, [[180, 470], [220, 410], [300, 398], [384, 412], [420, 470]], "rgba(12,74,108,0.55)");
  // A distant school drifting through the blue.
  for (let i = 0; i < 26; i++) {
    const x = 120 + rand() * 360, y = 210 + rand() * 110;
    const s = 0.32 + rand() * 0.3;
    ctx.globalAlpha = 0.35 + rand() * 0.3;
    fishShape(ctx, x, y, s, "#bfe6f2", { flip: rand() > 0.5, belly: "rgba(255,255,255,0.1)" });
  }
  ctx.globalAlpha = 1;
}

function paintSand(ctx, rand) {
  const grad = ctx.createLinearGradient(0, 448, 0, 540);
  grad.addColorStop(0, "#e8d29a");
  grad.addColorStop(0.5, "#d9ba7c");
  grad.addColorStop(1, "#b8945c");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 466);
  ctx.quadraticCurveTo(150, 444, 300, 458);
  ctx.quadraticCurveTo(450, 472, 600, 452);
  ctx.lineTo(600, 540);
  ctx.lineTo(0, 540);
  ctx.closePath();
  ctx.fill();
  // Caustic light dancing on the sand.
  for (let i = 0; i < 42; i++) {
    const x = rand() * 600, y = 462 + rand() * 70;
    ctx.globalAlpha = 0.10 + rand() * 0.2;
    ellipse(ctx, x, y, 16 + rand() * 30, 3.6 + rand() * 3, "#fff6d8");
  }
  ctx.globalAlpha = 1;
  // Pebbles and shells.
  for (let i = 0; i < 34; i++) {
    const x = rand() * 600, y = 468 + rand() * 64;
    ellipse(ctx, x, y, 3 + rand() * 6, 2 + rand() * 2.6,
      ["#c8a86e", "#a8885e", "#e8dcc0", "#d8a8a0"][i % 4]);
  }
  for (const [x, y, c] of [[66, 512, "#f2c8c0"], [318, 522, "#f6e3c8"], [556, 516, "#e8b8d0"]]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, 11, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(150,90,80,0.55)";
    ctx.lineWidth = 1.4;
    for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.sin(a) * 11, y - Math.cos(a) * 11);
      ctx.stroke();
    }
  }
}

function paintBackKelp(ctx) {
  kelpStrand(ctx, 26, 486, 300, "#0e6e52", 16);
  kelpStrand(ctx, 58, 492, 238, "#12805e", -12);
  kelpStrand(ctx, 574, 490, 322, "#0e6e52", -15);
  kelpStrand(ctx, 544, 496, 252, "#0f7a5c", 11);
  kelpStrand(ctx, 116, 494, 168, "#159068", 9);
  kelpStrand(ctx, 488, 498, 150, "#159068", -9);
}

function paintCoralGarden(ctx, twin, rand) {
  // Left staghorn thicket (a difference: violet in A, orange in B).
  ellipse(ctx, 92, 478, 74, 13, "rgba(6,40,66,0.35)");
  coralBranch(ctx, 66, 476, 1.15, "#2a7d8c", "#b8ecf2");
  coralBranch(ctx, 92, 480, 1.5, twin ? "#f28c3c" : "#9a5fd0", twin ? "#ffe3c0" : "#e3ccff");
  coralBranch(ctx, 124, 478, 1.0, "#e86a9e", "#ffd3e6");
  // Brain coral and tube sponges beside it.
  brainCoral(ctx, 168, 470, 30, "#3fae8a");
  tubeSponge(ctx, 196, 478, 44, "#f2c14e");
  tubeSponge(ctx, 214, 480, 30, "#b07aff");
  // Right garden: brain coral, sea fan, anemone with clownfish.
  ellipse(ctx, 500, 482, 80, 13, "rgba(6,40,66,0.35)");
  brainCoral(ctx, 534, 474, 34, "#e88a5e");
  coralBranch(ctx, 566, 482, 1.05, "#3fa8c8", "#c8f0ff");
  seaFan(ctx, 452, 478, 58, "rgba(232,106,158,0.8)");
  tubeSponge(ctx, 424, 484, 36, "#7ae0c8");
  anemone(ctx, 478, 446, twin);
  // Little reef fish weaving through the coral (seeded, same in both).
  const reefFish = ["#ffc93c", "#ff8a5e", "#63b8e0", "#ff6e9e", "#7ae0a0"];
  for (let i = 0; i < 12; i++) {
    const x = 40 + rand() * 520, y = 330 + rand() * 110;
    fishShape(ctx, x, y, 0.42 + rand() * 0.3, reefFish[i % reefFish.length],
      { flip: rand() > 0.5 });
  }
}

function brainCoral(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(10,50,60,0.45)";
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(x, y + 4, r * (0.82 - i * 0.2), Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y + 2, r * 0.92, Math.PI * 1.15, Math.PI * 1.6);
  ctx.stroke();
}

function tubeSponge(ctx, x, y, h, colour) {
  const grad = ctx.createLinearGradient(x - 9, 0, x + 9, 0);
  grad.addColorStop(0, hexWithAlpha(colour, 0.75));
  grad.addColorStop(0.5, colour);
  grad.addColorStop(1, hexWithAlpha(colour, 0.7));
  ctx.fillStyle = grad;
  polygon(ctx, [[x - 9, y], [x - 7, y - h], [x + 7, y - h], [x + 9, y]], grad);
  ellipse(ctx, x, y - h, 7.4, 3.2, "#123a4e");
  ellipse(ctx, x, y - h, 5, 2, "#0a2a3e");
}

function seaFan(ctx, x, y, size, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 1.7;
  for (let i = 0; i <= 10; i++) {
    const a = -Math.PI / 2 + (i / 10 - 0.5) * 1.7;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(Math.cos(a) * size * 0.55, Math.sin(a) * size * 0.55,
      Math.cos(a) * size, Math.sin(a) * size);
    ctx.stroke();
  }
  for (const t of [0.35, 0.55, 0.75, 0.95]) {
    ctx.beginPath();
    ctx.arc(0, 0, size * t, -Math.PI / 2 - 0.85, -Math.PI / 2 + 0.85);
    ctx.stroke();
  }
  ctx.restore();
}

function anemone(ctx, x, y, twin) {
  // Waving tentacles with glowing tips.
  for (let i = 0; i < 22; i++) {
    const a = -Math.PI / 2 + (i / 21 - 0.5) * 2.1;
    const len = 30 + (i % 4) * 5;
    const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len * 0.82;
    ctx.strokeStyle = i % 2 ? "#c86ad0" : "#e88ad8";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5, y + Math.sin(a) * len * 0.5 - 4, ex, ey);
    ctx.stroke();
    disc(ctx, ex, ey, 3.6, "#ffd3f2");
  }
  ellipse(ctx, x, y + 4, 26, 10, "#9a4a9e");
  // The clownfish who lives here (a difference: orange in A, teal in B).
  fishShape(ctx, x, y - 26, 0.95, twin ? "#2a9db8" : "#f28c3c",
    { stripe: "#ffffff", belly: "rgba(255,255,255,0.25)" });
}

function paintTreasureChest(ctx, twin) {
  const x = 392, baseY = 502;
  ellipse(ctx, x, baseY + 4, 64, 10, "rgba(90,60,30,0.4)");
  // Open lid, leaning back.
  ctx.save();
  ctx.translate(x - 44, baseY - 44);
  ctx.rotate(-0.62);
  fillRoundRect(ctx, 0, -26, 88, 28, 12, "#7a4a2c");
  fillRoundRect(ctx, 0, -26, 88, 9, 4, "#96603a");
  ctx.fillStyle = "#5e3a20";
  ctx.fillRect(10, -26, 8, 28);
  ctx.fillRect(70, -26, 8, 28);
  ctx.restore();
  // Gold heaped inside, spilling over the rim.
  ellipse(ctx, x, baseY - 46, 46, 15, "#f2c14e");
  ellipse(ctx, x - 16, baseY - 54, 26, 11, "#ffd98a");
  ellipse(ctx, x + 20, baseY - 52, 22, 10, "#e8ae3c");
  for (const [cx, cy] of [[-30, -50], [-8, -60], [14, -58], [32, -48], [2, -48]]) {
    disc(ctx, x + cx, baseY + cy, 6.4, "#ffe9a3");
    disc(ctx, x + cx, baseY + cy, 4.2, "#f2c14e");
  }
  // The great gem on top (a difference: ruby in A, emerald in B).
  const gem = twin ? "#2ad08a" : "#e83a5e";
  glow(ctx, x + 2, baseY - 66, 26, gem, 0.65);
  polygon(ctx, [[x - 10, baseY - 62], [x + 14, baseY - 62], [x + 2, baseY - 42]], gem);
  polygon(ctx, [[x - 10, baseY - 62], [x - 3, baseY - 74], [x + 8, baseY - 74], [x + 14, baseY - 62]],
    hexWithAlpha(gem, 0.75));
  sparkle(ctx, x + 12, baseY - 72, 7, "#ffffff");
  // Chest body with iron bands and a lock plate.
  fillRoundRect(ctx, x - 48, baseY - 44, 96, 46, 6, "#8a5a34");
  ctx.fillStyle = "rgba(60,36,18,0.5)";
  for (const py of [-32, -20, -8]) ctx.fillRect(x - 48, baseY + py, 96, 2.6);
  ctx.fillStyle = "#4a3a52";
  ctx.fillRect(x - 40, baseY - 44, 9, 46);
  ctx.fillRect(x + 31, baseY - 44, 9, 46);
  fillRoundRect(ctx, x - 11, baseY - 40, 22, 26, 5, "#c8a03c");
  disc(ctx, x, baseY - 30, 5, "#5e4416");
  fillRoundRect(ctx, x - 2.4, baseY - 30, 4.8, 9, 2, "#5e4416");
  // Coins spilled on the sand.
  for (const [cx, cy] of [[-64, 2], [-52, 8], [58, 4], [70, 10], [44, 12]]) {
    ellipse(ctx, x + cx, baseY + cy, 8, 3.6, "#f2c14e");
    ellipse(ctx, x + cx, baseY + cy - 1.6, 6, 2.6, "#ffe9a3");
  }
}

function paintClamAndStarfish(ctx, twin) {
  // Giant clam (a difference: open with a pearl in A, shut in B).
  const x = 150, y = 500;
  ellipse(ctx, x, y + 8, 44, 8, "rgba(90,60,30,0.35)");
  const shell = (lift) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(lift);
    ctx.fillStyle = "#b07ab8";
    ctx.beginPath();
    ctx.arc(0, 0, 40, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(90,50,110,0.6)";
    ctx.lineWidth = 2.4;
    for (const a of [-1.1, -0.7, -0.35, 0, 0.35, 0.7, 1.1]) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.sin(a) * 40, -Math.cos(a) * 40);
      ctx.stroke();
    }
    ctx.restore();
  };
  if (twin) {
    shell(0.1);
    ellipse(ctx, x, y - 2, 40, 7, "#8a5a9e");
  } else {
    shell(-0.5);
    ellipse(ctx, x, y - 6, 34, 12, "#e8a8c8");
    glow(ctx, x, y - 16, 30, "#fff3e0", 0.8);
    disc(ctx, x, y - 16, 11, "#fff8ec");
    disc(ctx, x - 3.6, y - 20, 3.6, "#ffffff");
    sparkle(ctx, x + 13, y - 26, 6, "#ffffff");
  }
  ellipse(ctx, x, y + 2, 42, 10, "#9a68a8");
  // Starfish on the sand (a difference: orange in A, violet in B).
  starfish(ctx, 252, 502, 21, twin ? "#9a5fd0" : "#f28c3c");
  starfish(ctx, 70, 528, 13, "#e86a9e");
  starfish(ctx, 470, 524, 12, "#f2c14e");
}

function paintAngelfishTrio(ctx, twin) {
  // Three angelfish cruising in formation. The middle one is a
  // difference: present in A, slipped away in B.
  fishShape(ctx, 168, 238, 1.25, "#f2d24e", { stripe: "#2b4a7d" });
  if (!twin) fishShape(ctx, 212, 270, 1.4, "#63b8e0", { stripe: "#f28c3c" });
  fishShape(ctx, 162, 300, 1.15, "#ff8ab0", { stripe: "#7a3b8c" });
  bubble(ctx, 196, 226, 3.4);
  bubble(ctx, 204, 212, 2.6);
}

function paintTurtle(ctx, twin) {
  const x = 306, y = 146;
  // Flippers, mid-stroke.
  ellipse(ctx, x - 34, y + 34, 26, 10, "#2a8a6e", 0.7);
  ellipse(ctx, x + 40, y + 32, 24, 9.4, "#2a8a6e", -0.6);
  ellipse(ctx, x - 52, y - 16, 20, 8, "#35a07e", -0.8);
  // Shell with a patterned rim.
  const shellGrad = ctx.createRadialGradient(x - 16, y - 18, 12, x, y, 72);
  shellGrad.addColorStop(0, "#4fc48e");
  shellGrad.addColorStop(0.65, "#2a9d6e");
  shellGrad.addColorStop(1, "#1c7350");
  ellipse(ctx, x, y, 64, 42, shellGrad);
  ellipse(ctx, x, y + 6, 56, 34, "rgba(255,240,200,0.20)");
  ctx.strokeStyle = "rgba(14,80,54,0.65)";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x, y, 64, 42, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y - 2, 42, 27, 0, 0, Math.PI * 2); ctx.stroke();
  for (const a of [0.4, 1.2, 2.0, 2.8, 3.6, 4.4, 5.2]) {
    strokeLine(ctx, x + Math.cos(a) * 42, y - 2 + Math.sin(a) * 27,
      x + Math.cos(a) * 62, y + Math.sin(a) * 40, "rgba(14,80,54,0.55)", 2.6);
  }
  // Pale spots on the shell (a difference: gone in twin B).
  if (!twin) {
    for (const [sx, sy, sr] of [[-24, -14, 8], [6, -20, 9.4], [28, -6, 7.4], [-8, 4, 7], [18, 12, 6]]) {
      disc(ctx, x + sx, y + sy, sr, "rgba(240,250,210,0.85)");
      disc(ctx, x + sx, y + sy, sr * 0.55, "rgba(190,230,170,0.9)");
    }
  }
  // Head with a sleepy smile.
  ellipse(ctx, x + 66, y - 6, 17, 13.4, "#35a07e");
  disc(ctx, x + 72, y - 10, 3.4, "#123a2c");
  disc(ctx, x + 73.2, y - 11.2, 1.3, "#ffffff");
  ctx.strokeStyle = "#1c5e42";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + 74, y - 2, 5, 0.1 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  disc(ctx, x + 64, y - 1, 3.6, "rgba(255,160,160,0.5)");
  polygon(ctx, [[x - 62, y + 6], [x - 76, y + 12], [x - 60, y + 16]], "#2a8a6e");
  bubble(ctx, x + 88, y - 24, 3.6);
  bubble(ctx, x + 96, y - 38, 2.6);
}

function paintJellyfish(ctx, twin) {
  jellyfish(ctx, 492, 96, 1.15, twin ? "#63b8e0" : "#ff8ab0");
  jellyfish(ctx, 404, 66, 0.62, "#c8a8ff");
  jellyfish(ctx, 556, 176, 0.5, "#7ae0c8");
}

function jellyfish(ctx, x, y, s, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  glow(ctx, 0, 0, 52, colour, 0.45);
  // Trailing tentacles.
  ctx.lineCap = "round";
  for (let i = 0; i < 7; i++) {
    const tx = -24 + i * 8;
    ctx.strokeStyle = hexWithAlpha(colour, 0.75);
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(tx, 12);
    ctx.bezierCurveTo(tx - 7, 34, tx + 7, 52, tx - 3, 76 + (i % 3) * 9);
    ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    const tx = -13 + i * 9;
    ctx.strokeStyle = hexWithAlpha(colour, 0.95);
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(tx, 10);
    ctx.bezierCurveTo(tx + 6, 28, tx - 6, 40, tx + 2, 56);
    ctx.stroke();
  }
  // Bell.
  const bell = ctx.createRadialGradient(-8, -14, 6, 0, 0, 40);
  bell.addColorStop(0, "rgba(255,255,255,0.85)");
  bell.addColorStop(0.45, hexWithAlpha(colour, 0.85));
  bell.addColorStop(1, hexWithAlpha(colour, 0.6));
  ctx.fillStyle = bell;
  ctx.beginPath();
  ctx.arc(0, 8, 34, Math.PI, 0);
  ctx.quadraticCurveTo(22, 18, 12, 12);
  ctx.quadraticCurveTo(0, 20, -12, 12);
  ctx.quadraticCurveTo(-22, 18, -34, 8);
  ctx.closePath();
  ctx.fill();
  for (const [sx, sy] of [[-16, -12], [4, -20], [17, -8]]) {
    disc(ctx, sx, sy, 4.4, "rgba(255,255,255,0.55)");
  }
  ctx.restore();
}

function paintSeahorse(ctx, twin) {
  // A seahorse holding the right-hand kelp (a difference: golden in
  // A, pink in B).
  const x = 540, y = 268;
  const body = twin ? "#ff8ab0" : "#f2c14e";
  const shade = twin ? "#e86a9e" : "#d8a03c";
  ctx.lineCap = "round";
  // Curled tail gripping the kelp.
  ctx.strokeStyle = shade;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x - 2, y + 44);
  ctx.bezierCurveTo(x + 16, y + 62, x + 30, y + 52, x + 24, y + 38);
  ctx.stroke();
  ctx.lineWidth = 6.4;
  ctx.beginPath();
  ctx.arc(x + 20, y + 42, 8, Math.PI * 0.2, Math.PI * 1.7);
  ctx.stroke();
  // S-curved body.
  ctx.strokeStyle = body;
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(x + 4, y - 34);
  ctx.bezierCurveTo(x - 14, y - 12, x - 12, y + 16, x - 2, y + 46);
  ctx.stroke();
  // Belly rings.
  ctx.strokeStyle = hexWithAlpha(shade, 0.8);
  ctx.lineWidth = 2.6;
  for (let i = 0; i < 6; i++) {
    const ry = y - 22 + i * 12;
    ctx.beginPath();
    ctx.arc(x - 6 + Math.sin(i) * 2, ry, 8.6, -0.4, Math.PI * 0.75);
    ctx.stroke();
  }
  // Dorsal fin, fluttering.
  ellipse(ctx, x + 12, y + 2, 13, 7, hexWithAlpha(body, 0.65), -0.7);
  ellipse(ctx, x + 10, y - 30, 9, 5.4, hexWithAlpha(body, 0.65), 0.6);
  // Head with coronet and tube snout.
  disc(ctx, x + 6, y - 42, 11, body);
  polygon(ctx, [[x + 14, y - 46], [x + 32, y - 42], [x + 14, y - 36]], shade);
  disc(ctx, x + 32, y - 42, 3.4, shade);
  for (const [cx, cy] of [[-4, -56], [3, -60], [10, -56]]) {
    disc(ctx, x + cx, y + cy, 3.6, shade);
  }
  disc(ctx, x + 9, y - 45, 3, "#5e4416");
  disc(ctx, x + 10, y - 46, 1.2, "#ffffff");
  disc(ctx, x + 3, y - 38, 3.2, "rgba(255,140,140,0.55)");
}

function paintDiver(ctx, twin, rand) {
  // Brass-helmet diver paddling in the top-left corner.
  const x = 104, y = 128;
  // Air hose snaking up to the surface.
  ctx.strokeStyle = "rgba(240,230,200,0.8)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 26);
  ctx.bezierCurveTo(x - 34, y - 60, x + 6, y - 92, x - 16, -6);
  ctx.stroke();
  // Legs kicking, flippers on.
  ctx.strokeStyle = "#c85a34";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 8, y + 30); ctx.quadraticCurveTo(x - 26, y + 48, x - 34, y + 66); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 10, y + 30); ctx.quadraticCurveTo(x + 6, y + 52, x - 6, y + 68); ctx.stroke();
  polygon(ctx, [[x - 42, y + 62], [x - 26, y + 70], [x - 44, y + 80]], "#f2c14e");
  polygon(ctx, [[x - 14, y + 64], [x + 2, y + 72], [x - 16, y + 84]], "#f2c14e");
  // Canvas suit with a weighted belt.
  fillRoundRect(ctx, x - 17, y - 6, 36, 42, 13, "#d86a3c");
  fillRoundRect(ctx, x - 17, y - 6, 13, 42, 6, "#e88a54");
  fillRoundRect(ctx, x - 17, y + 22, 36, 9, 4, "#5e4416");
  disc(ctx, x + 1, y + 26.5, 4.4, "#c8a03c");
  // Arms: one waving, one holding a lantern.
  ctx.strokeStyle = "#d86a3c";
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(x - 14, y + 4); ctx.quadraticCurveTo(x - 34, y - 6, x - 38, y - 26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 16, y + 6); ctx.quadraticCurveTo(x + 34, y + 14, x + 40, y + 30); ctx.stroke();
  disc(ctx, x - 38, y - 28, 5.4, "#f2c49b");
  glow(ctx, x + 44, y + 44, 30, "#ffc95e", 0.6);
  fillRoundRect(ctx, x + 36, y + 34, 16, 20, 4, "#5e4416");
  fillRoundRect(ctx, x + 39, y + 37, 10, 14, 3, "#ffe9a3");
  // The great brass helmet.
  const helm = ctx.createRadialGradient(x - 8, y - 34, 6, x, y - 22, 30);
  helm.addColorStop(0, "#f2d894");
  helm.addColorStop(0.6, "#c8a03c");
  helm.addColorStop(1, "#96702a");
  disc(ctx, x, y - 22, 24, helm);
  disc(ctx, x + 6, y - 22, 13.4, "#7a5a20");
  disc(ctx, x + 6, y - 22, 11, "#bfe6f2");
  disc(ctx, x + 6, y - 20, 7.6, "#f2c49b");
  disc(ctx, x + 9, y - 22, 1.8, "#2b2140");
  ctx.strokeStyle = "#a86a50";
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(x + 8, y - 17, 3.4, 0.1 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    disc(ctx, x + 6 + Math.cos(a) * 12.4, y - 22 + Math.sin(a) * 12.4, 1.7, "#f2d894");
  }
  disc(ctx, x - 16, y - 30, 5.4, "#96702a");
  // Bubble stream from the helmet valve (a difference: gone in B).
  // Rand is consumed identically in both twins either way.
  const bubbles = [];
  for (let i = 0; i < 9; i++) {
    bubbles.push([x + 30 + rand() * 26, y - 44 - i * 13 - rand() * 6, 2.4 + rand() * 3.6]);
  }
  if (!twin) {
    for (const [bx, by, br] of bubbles) bubble(ctx, bx, by, br);
  }
}

function paintPlankton(ctx, rand) {
  for (let i = 0; i < 90; i++) {
    ctx.globalAlpha = 0.12 + rand() * 0.4;
    disc(ctx, rand() * 600, rand() * 500, 0.9 + rand() * 1.5, "#d8f6ff");
  }
  ctx.globalAlpha = 1;
  sparkle(ctx, 356, 96, 6, "#d8f6ff");
  sparkle(ctx, 120, 330, 5, "#bfe6f2");
}
