// paint-atlas-c.js — scenes 19–21 of the 24-scene edition:
// The Night Circus, Volcano Island and The Moon Landing.
// Twelve hidden differences in each.

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, sparkle, starField, cloud, crescentMoon, bunting,
  festoonLights, windowPane, sittingCat, personFigure, starShape,
  finishPainting, hexWithAlpha, waterShimmer,
} from "./paint-kit.js";

// ------------------------------------------------------------------
// 19. The Night Circus — a big top, an elephant and a tightrope.
// ------------------------------------------------------------------
export function paintCircus(ctx, variant) {
  const rand = seededRandom(606060);
  const twin = variant === "B";

  verticalSky(ctx, [[0, "#120e36"], [0.5, "#2c1a5e"], [0.85, "#5e2a5e"], [1, "#7a3a5e"]], 600, 480);
  starField(ctx, rand, 130, 320, "#ffffff", 1.6);
  crescentMoon(ctx, 84, 76, 24, "#ffeec2", twin);
  // A firework over the big top (a difference: its colour).
  paintFirework(ctx, 502, 88, twin ? "#63b8e0" : "#ff8ab0", rand);
  paintFirework(ctx, 176, 120, "#7ae0c8", rand);
  cloud(ctx, 330, 70, 0.55, "#3d2c6e", 0.7);

  // Fairground ground with sawdust ring.
  const ground = ctx.createLinearGradient(0, 452, 0, 540);
  ground.addColorStop(0, "#4a2a52");
  ground.addColorStop(1, "#2c1838");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 452, 600, 88);
  ellipse(ctx, 300, 508, 230, 30, "#8a6238");
  ellipse(ctx, 300, 506, 204, 25, "#a87a48");
  for (let i = 0; i < 60; i++) {
    ctx.globalAlpha = 0.3 + rand() * 0.5;
    disc(ctx, 110 + rand() * 380, 486 + rand() * 44, 1.9, "#e8c9a0");
  }
  ctx.globalAlpha = 1;

  paintBigTop(ctx, twin);
  // Tightrope between two poles, high on the right.
  strokeLine(ctx, 392, 452, 392, 196, "#5e4030", 7);
  strokeLine(ctx, 566, 452, 566, 196, "#5e4030", 7);
  for (const px of [392, 566]) {
    polygon(ctx, [[px - 16, 452], [px + 16, 452], [px + 8, 428], [px - 8, 428]], "#5e4030");
    disc(ctx, px, 192, 6, "#ffc95e");
  }
  ctx.strokeStyle = "rgba(255,243,224,0.9)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(392, 200);
  ctx.quadraticCurveTo(479, 222, 566, 200);
  ctx.stroke();
  paintTightropeWalker(ctx, twin);
  // String lights from the tent peak to the poles.
  festoonLights(ctx, 300, 128, 566, 196, 34, 10,
    ["#ffc95e", "#ff8ab0", "#7ae0c8"], rand);
  festoonLights(ctx, 300, 128, 40, 210, 34, 10,
    ["#7ae0c8", "#ffc95e", "#ff8ab0"], rand);

  paintTicketBoothSmall(ctx, twin);
  paintElephant(ctx, twin);
  paintClown(ctx, twin);
  // A great drum beside the clown (a difference: its colour).
  paintDrum(ctx, 382, 512, twin ? "#2a9d8f" : "#c8283c");
  paintCandyCart(ctx, twin);
  // Bunting across the front (a difference: one flag).
  strokeLine(ctx, 96, 530, 96, 446, "#2b2140", 5);
  strokeLine(ctx, 262, 530, 262, 446, "#2b2140", 5);
  bunting(ctx, 96, 448, 262, 448, 20, 8,
    ["#e8544e", "#ffc95e", "#2a9d8f", "#63b8e0", "#ff8ab0"],
    twin ? { 3: "#9a5fd0" } : null);
  // The circus cat (a difference: gone in B).
  if (!twin) sittingCat(ctx, 542, 498, 0.9, "#1d1838", true);
  // Audience silhouettes along the bottom edge.
  for (let i = 0; i < 9; i++) {
    const ax = 30 + i * 68 + (rand() - 0.5) * 16;
    disc(ctx, ax, 536, 17, "#160f2c");
    ellipse(ctx, ax, 556, 24, 16, "#160f2c");
  }
  finishPainting(ctx, rand, "rgba(16,6,40,0.3)");
}

function paintFirework(ctx, x, y, colour, rand) {
  glow(ctx, x, y, 60, colour, 0.4);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + rand() * 0.2;
    const len = 26 + rand() * 24;
    ctx.strokeStyle = hexWithAlpha(colour, 0.9);
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 7, y + Math.sin(a) * 7);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
    disc(ctx, x + Math.cos(a) * (len + 5), y + Math.sin(a) * (len + 5), 2.6, "#ffffff");
  }
  sparkle(ctx, x, y, 9, "#ffffff");
}

function paintBigTop(ctx, twin) {
  const cx = 300, baseY = 472;
  ellipse(ctx, cx, baseY + 8, 196, 16, "rgba(0,0,0,0.45)");
  // Striped walls.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - 168, baseY);
  ctx.lineTo(cx - 150, 300);
  ctx.lineTo(cx + 150, 300);
  ctx.lineTo(cx + 168, baseY);
  ctx.closePath();
  ctx.clip();
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 ? "#fff3e0" : "#c8283c";
    const bx = cx - 168 + i * 28;
    ctx.beginPath();
    ctx.moveTo(bx, baseY);
    ctx.lineTo(bx + 14, 292);
    ctx.lineTo(bx + 42, 292);
    ctx.lineTo(bx + 28, baseY);
    ctx.closePath();
    ctx.fill();
  }
  const shade = ctx.createLinearGradient(cx - 168, 0, cx + 168, 0);
  shade.addColorStop(0, "rgba(30,10,50,0.4)");
  shade.addColorStop(0.5, "rgba(30,10,50,0)");
  shade.addColorStop(1, "rgba(30,10,50,0.4)");
  ctx.fillStyle = shade;
  ctx.fillRect(cx - 168, 292, 336, baseY - 292);
  ctx.restore();
  // Conical roof, also striped.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - 178, 304);
  ctx.quadraticCurveTo(cx, 262, cx + 178, 304);
  ctx.lineTo(cx, 128);
  ctx.closePath();
  ctx.clip();
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 ? "#fff3e0" : "#c8283c";
    polygon(ctx, [[cx, 122], [cx - 190 + i * 32, 312], [cx - 158 + i * 32, 312]],
      i % 2 ? "#fff3e0" : "#c8283c");
  }
  const roofShade = ctx.createLinearGradient(cx - 178, 0, cx + 178, 0);
  roofShade.addColorStop(0, "rgba(30,10,50,0.42)");
  roofShade.addColorStop(0.5, "rgba(30,10,50,0)");
  roofShade.addColorStop(1, "rgba(30,10,50,0.42)");
  ctx.fillStyle = roofShade;
  ctx.fillRect(cx - 178, 122, 356, 190);
  ctx.restore();
  // Scalloped valance with bulbs.
  for (let i = 0; i < 12; i++) {
    const vx = cx - 165 + i * 30;
    disc(ctx, vx + 15, 306, 15, i % 2 ? "#fff3e0" : "#c8283c");
    const colour = ["#ffc95e", "#ff8ab0", "#7ae0c8"][i % 3];
    glow(ctx, vx + 15, 318, 15, colour, 0.6);
    disc(ctx, vx + 15, 318, 4, colour);
  }
  // Entrance arch with warm light and a star sign.
  ctx.fillStyle = "#3a1430";
  ctx.beginPath();
  ctx.arc(cx, 396, 52, Math.PI, 0);
  ctx.lineTo(cx + 52, baseY);
  ctx.lineTo(cx - 52, baseY);
  ctx.closePath();
  ctx.fill();
  glow(ctx, cx, 420, 74, "#ffc95e", 0.55);
  ctx.fillStyle = "#ffd98a";
  ctx.beginPath();
  ctx.arc(cx, 402, 40, Math.PI, 0);
  ctx.lineTo(cx + 40, baseY);
  ctx.lineTo(cx - 40, baseY);
  ctx.closePath();
  ctx.fill();
  // Curtains tied back.
  for (const side of [-1, 1]) {
    ctx.fillStyle = "#a81f30";
    ctx.beginPath();
    ctx.moveTo(cx + side * 52, 356);
    ctx.quadraticCurveTo(cx + side * 30, 420, cx + side * 52, baseY);
    ctx.lineTo(cx + side * 66, baseY);
    ctx.quadraticCurveTo(cx + side * 52, 414, cx + side * 64, 362);
    ctx.closePath();
    ctx.fill();
    disc(ctx, cx + side * 56, 424, 6, "#ffc95e");
  }
  starShape(ctx, cx, 330, 21, "#ffc95e");
  glow(ctx, cx, 330, 40, "#ffc95e", 0.5);
  // Peak flag (a difference: its colour).
  strokeLine(ctx, cx, 128, cx, 76, "#e8dcf4", 4);
  disc(ctx, cx, 72, 5.4, "#ffc95e");
  polygon(ctx, [[cx, 78], [cx + 46, 90], [cx, 104]], twin ? "#63b8e0" : "#ff5ea8");
  // Guy ropes and pegs.
  ctx.strokeStyle = "rgba(255,243,224,0.55)";
  ctx.lineWidth = 2.4;
  for (const [gx, gy] of [[cx - 170, 310], [cx + 170, 310]]) {
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + (gx < cx ? -34 : 34), baseY + 4);
    ctx.stroke();
  }
}

function paintTightropeWalker(ctx, twin) {
  const x = 479, ropeY = 211;
  // Balance umbrella (a difference: its colour).
  const umbrella = twin ? "#57c86e" : "#e8544e";
  strokeLine(ctx, x + 6, ropeY - 52, x + 2, ropeY - 96, "#5e4030", 3.6);
  ctx.fillStyle = umbrella;
  ctx.beginPath();
  ctx.arc(x + 2, ropeY - 94, 42, Math.PI, 0);
  ctx.quadraticCurveTo(x + 2, ropeY - 80, x - 40, ropeY - 94);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.beginPath();
  ctx.moveTo(x + 2, ropeY - 136);
  ctx.quadraticCurveTo(x - 16, ropeY - 112, x - 24, ropeY - 92);
  ctx.quadraticCurveTo(x - 8, ropeY - 98, x + 2, ropeY - 94);
  ctx.closePath();
  ctx.fill();
  disc(ctx, x + 2, ropeY - 138, 4.4, "#ffc95e");
  // The walker herself, arms out, one foot before the other.
  disc(ctx, x, ropeY - 66, 10.6, "#f2c49b");
  ctx.fillStyle = "#7a3b8c";
  ctx.beginPath(); ctx.arc(x, ropeY - 71, 11, Math.PI, 0); ctx.closePath(); ctx.fill();
  disc(ctx, x, ropeY - 84, 6, "#7a3b8c");
  disc(ctx, x + 4, ropeY - 65, 1.9, "#241a42");
  disc(ctx, x + 7, ropeY - 60, 3.2, "rgba(255,140,140,0.6)");
  polygon(ctx, [[x - 9, ropeY - 56], [x + 9, ropeY - 56], [x + 17, ropeY - 22],
    [x - 17, ropeY - 22]], "#ff8ab0");
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  for (let i = 0; i < 5; i++) disc(ctx, x - 12 + i * 6, ropeY - 26, 2.8, "#ffffff");
  ctx.strokeStyle = "#f2c49b";
  ctx.lineWidth = 6.4;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 8, ropeY - 50); ctx.quadraticCurveTo(x - 30, ropeY - 58, x - 40, ropeY - 72); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 8, ropeY - 50); ctx.quadraticCurveTo(x + 22, ropeY - 56, x + 7, ropeY - 58); ctx.stroke();
  ctx.strokeStyle = "#f2c49b";
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(x - 5, ropeY - 24); ctx.lineTo(x - 13, ropeY - 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 6, ropeY - 24); ctx.lineTo(x + 15, ropeY - 3); ctx.stroke();
  ellipse(ctx, x - 15, ropeY, 8, 3.6, "#c8283c");
  ellipse(ctx, x + 17, ropeY - 1, 8, 3.6, "#c8283c");
}

function paintTicketBoothSmall(ctx, twin) {
  const x = 26, baseY = 372;
  ellipse(ctx, x + 52, baseY + 5, 62, 9, "rgba(0,0,0,0.45)");
  ctx.fillStyle = "#2a6e8c";
  ctx.fillRect(x, baseY - 104, 104, 104);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fillRect(x, baseY - 104, 32, 104);
  for (let i = 0; i < 6; i++) {
    polygon(ctx, [[x - 6 + i * 20, baseY - 104], [x + 14 + i * 20, baseY - 104],
      [x + 52 + (i - 2.5) * 6.4, baseY - 140]], i % 2 ? "#fff3e0" : "#2a9d8f");
  }
  disc(ctx, x + 52, baseY - 144, 5.6, "#ffc95e");
  // Sign (a difference: star → moon).
  fillRoundRect(ctx, x + 12, baseY - 98, 80, 32, 9, "#241448");
  ctx.strokeStyle = "#ffc95e";
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(x + 12, baseY - 98, 80, 32, 9); ctx.stroke();
  if (twin) crescentMoon(ctx, x + 32, baseY - 82, 10.6, "#ffe9a3", false);
  else starShape(ctx, x + 32, baseY - 82, 12, "#ffe9a3");
  ctx.fillStyle = "#fff3e0";
  ctx.font = "bold 14px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("TICKETS", x + 48, baseY - 77);
  fillRoundRect(ctx, x + 16, baseY - 58, 72, 44, 8, "#fff3cf");
  glow(ctx, x + 52, baseY - 36, 36, "#ffc95e", 0.4);
  disc(ctx, x + 52, baseY - 40, 12, "#c98a5e");
  ctx.fillStyle = "#c8283c";
  ctx.beginPath(); ctx.arc(x + 52, baseY - 46, 12.6, Math.PI, 0); ctx.closePath(); ctx.fill();
  ellipse(ctx, x + 52, baseY - 46, 17, 3.8, "#c8283c");
  disc(ctx, x + 57, baseY - 39, 1.9, "#241a42");
  fillRoundRect(ctx, x + 10, baseY - 16, 84, 10, 4, "#1d4e63");
}

function paintElephant(ctx, twin) {
  const x = 118, baseY = 512;
  ellipse(ctx, x, baseY + 6, 86, 11, "rgba(0,0,0,0.45)");
  // Legs.
  for (const lx of [-52, -30, 34, 56]) {
    fillRoundRect(ctx, x + lx - 13, baseY - 62, 26, 64, 11, "#8a94b8");
    ellipse(ctx, x + lx, baseY + 1, 15, 6, "#7a84a4");
    for (let i = -1; i <= 1; i++) disc(ctx, x + lx + i * 8, baseY - 3, 3, "#f4f8ff");
  }
  // Body.
  ellipse(ctx, x, baseY - 96, 74, 52, "#9aa6c4");
  ellipse(ctx, x - 16, baseY - 112, 46, 32, "rgba(255,255,255,0.28)");
  // Decorated blanket (a difference: its colour).
  const blanket = twin ? "#2a9d8f" : "#c8283c";
  fillRoundRect(ctx, x - 46, baseY - 146, 92, 58, 14, blanket);
  ctx.strokeStyle = "#ffc95e";
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.roundRect(x - 38, baseY - 138, 76, 42, 10); ctx.stroke();
  starShape(ctx, x, baseY - 117, 15, "#ffc95e");
  for (let i = 0; i < 7; i++) {
    disc(ctx, x - 40 + i * 13.4, baseY - 84, 4, "#ffc95e");
  }
  // Head, ear and trunk holding a flower.
  disc(ctx, x + 66, baseY - 118, 36, "#9aa6c4");
  ellipse(ctx, x + 48, baseY - 112, 24, 32, "#7a84a4", 0.3);
  ellipse(ctx, x + 48, baseY - 112, 15, 22, "#c8a8c0", 0.3);
  ctx.strokeStyle = "#9aa6c4";
  ctx.lineWidth = 19;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 94, baseY - 106);
  ctx.quadraticCurveTo(x + 122, baseY - 76, x + 108, baseY - 40);
  ctx.stroke();
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(x + 108, baseY - 42);
  ctx.quadraticCurveTo(x + 102, baseY - 24, x + 88, baseY - 22);
  ctx.stroke();
  // Flower in the trunk tip.
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, x + 84 + Math.cos(a) * 8, baseY - 26 + Math.sin(a) * 8, 6.4, 4.2, "#ff8ab0", a);
  }
  disc(ctx, x + 84, baseY - 26, 5, "#ffd94e");
  // Tusk, eye, cheek, party hat.
  ctx.strokeStyle = "#fff6e6";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x + 88, baseY - 92);
  ctx.quadraticCurveTo(x + 104, baseY - 80, x + 108, baseY - 64);
  ctx.stroke();
  disc(ctx, x + 74, baseY - 126, 4.4, "#241a42");
  disc(ctx, x + 75.6, baseY - 127.8, 1.6, "#ffffff");
  disc(ctx, x + 84, baseY - 110, 6.4, "rgba(255,150,170,0.55)");
  polygon(ctx, [[x + 50, baseY - 148], [x + 82, baseY - 148], [x + 66, baseY - 192]], "#ffc95e");
  polygon(ctx, [[x + 58, baseY - 162], [x + 74, baseY - 162], [x + 66, baseY - 192]], "#ff8ab0");
  disc(ctx, x + 66, baseY - 194, 7, "#ff5ea8");
  // Tail with a bow.
  ctx.strokeStyle = "#8a94b8";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 72, baseY - 112);
  ctx.quadraticCurveTo(x - 88, baseY - 80, x - 80, baseY - 52);
  ctx.stroke();
  polygon(ctx, [[x - 80, baseY - 48], [x - 94, baseY - 56], [x - 93, baseY - 40]], "#ff8ab0");
  polygon(ctx, [[x - 80, baseY - 48], [x - 66, baseY - 56], [x - 67, baseY - 40]], "#ff8ab0");
}

function paintClown(ctx, twin) {
  const x = 300, baseY = 516;
  ellipse(ctx, x, baseY + 5, 46, 8, "rgba(0,0,0,0.45)");
  // Baggy trousers and huge shoes.
  polygon(ctx, [[x - 20, baseY - 62], [x - 2, baseY - 62], [x - 8, baseY - 12], [x - 30, baseY - 12]], "#63b8e0");
  polygon(ctx, [[x + 2, baseY - 62], [x + 20, baseY - 62], [x + 30, baseY - 12], [x + 8, baseY - 12]], "#ff8ab0");
  ellipse(ctx, x - 24, baseY - 6, 19, 8, "#c8283c");
  ellipse(ctx, x + 24, baseY - 6, 19, 8, "#c8283c");
  disc(ctx, x - 38, baseY - 10, 6, "#ffc95e");
  disc(ctx, x + 38, baseY - 10, 6, "#ffc95e");
  // Jacket with pom-pom buttons.
  polygon(ctx, [[x - 24, baseY - 118], [x + 24, baseY - 118], [x + 20, baseY - 58], [x - 20, baseY - 58]], "#ffd94e");
  polygon(ctx, [[x, baseY - 118], [x + 24, baseY - 118], [x + 20, baseY - 58], [x, baseY - 58]], "#f2a541");
  disc(ctx, x, baseY - 102, 7, "#e8544e");
  disc(ctx, x, baseY - 82, 7, "#2a9d8f");
  disc(ctx, x, baseY - 64, 7, "#9a5fd0");
  // Arms thrown wide, juggling.
  ctx.strokeStyle = "#ffd94e";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 20, baseY - 108); ctx.quadraticCurveTo(x - 48, baseY - 122, x - 58, baseY - 148); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 20, baseY - 108); ctx.quadraticCurveTo(x + 48, baseY - 122, x + 58, baseY - 148); ctx.stroke();
  disc(ctx, x - 60, baseY - 152, 9, "#ffffff");
  disc(ctx, x + 60, baseY - 152, 9, "#ffffff");
  // Juggling balls (one is a difference: its colour).
  const balls = [
    [x - 62, baseY - 196, "#e8544e"],
    [x, baseY - 228, twin ? "#57c86e" : "#63b8e0"],
    [x + 62, baseY - 196, "#ffc95e"],
    [x - 34, baseY - 222, "#ff8ab0"],
    [x + 34, baseY - 222, "#9a5fd0"],
  ];
  ctx.strokeStyle = "rgba(255,243,224,0.4)";
  ctx.lineWidth = 2.4;
  ctx.setLineDash([4, 7]);
  ctx.beginPath();
  ctx.moveTo(x - 60, baseY - 160);
  ctx.quadraticCurveTo(x, baseY - 262, x + 60, baseY - 160);
  ctx.stroke();
  ctx.setLineDash([]);
  for (const [bx, by, colour] of balls) {
    disc(ctx, bx, by, 13, colour);
    disc(ctx, bx - 4, by - 4, 4.4, "rgba(255,255,255,0.75)");
  }
  // Ruffle collar and face.
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI;
    disc(ctx, x - 26 + i * 6.5, baseY - 122 + Math.sin(a) * 7, 8.6, i % 2 ? "#ffffff" : "#ff8ab0");
  }
  disc(ctx, x, baseY - 146, 24, "#fff6e6");
  disc(ctx, x - 26, baseY - 152, 11, "#e8544e");          // hair puffs
  disc(ctx, x + 26, baseY - 152, 11, "#e8544e");
  disc(ctx, x, baseY - 170, 10, "#e8544e");
  polygon(ctx, [[x - 13, baseY - 166], [x + 13, baseY - 166], [x, baseY - 196]], "#2a9d8f");
  disc(ctx, x, baseY - 198, 6, "#ffc95e");
  disc(ctx, x - 9, baseY - 150, 3.4, "#241a42");
  disc(ctx, x + 9, baseY - 150, 3.4, "#241a42");
  ctx.strokeStyle = "#241a42";
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(x - 9, baseY - 156, 6, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 9, baseY - 156, 6, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  disc(ctx, x, baseY - 141, 7.6, "#e02e4e");              // nose
  disc(ctx, x - 2.6, baseY - 144, 2.6, "rgba(255,255,255,0.8)");
  ctx.strokeStyle = "#c8283c";
  ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.arc(x, baseY - 136, 13, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  disc(ctx, x - 17, baseY - 136, 5.6, "rgba(255,120,150,0.7)");
  disc(ctx, x + 17, baseY - 136, 5.6, "rgba(255,120,150,0.7)");
  // A balloon tied to his wrist (a difference: its colour).
  ctx.strokeStyle = "rgba(255,243,224,0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 60, baseY - 152);
  ctx.quadraticCurveTo(x - 84, baseY - 186, x - 88, baseY - 216);
  ctx.stroke();
  const balloon = twin ? "#9a5fd0" : "#e8544e";
  ellipse(ctx, x - 88, baseY - 242, 21, 26, balloon);
  ellipse(ctx, x - 96, baseY - 252, 7, 11, "rgba(255,255,255,0.5)", -0.4);
  polygon(ctx, [[x - 93, baseY - 217], [x - 83, baseY - 217], [x - 88, baseY - 209]], balloon);
}

function paintDrum(ctx, x, baseY, colour) {
  ellipse(ctx, x, baseY + 5, 52, 9, "rgba(0,0,0,0.45)");
  ctx.fillStyle = colour;
  ctx.fillRect(x - 44, baseY - 58, 88, 58);
  ctx.fillStyle = "rgba(255,255,255,0.2)";
  ctx.fillRect(x - 44, baseY - 58, 26, 58);
  ellipse(ctx, x, baseY - 58, 44, 12, "#fff3e0");
  ellipse(ctx, x, baseY - 58, 34, 8.6, "#f2e3c8");
  ctx.strokeStyle = "#ffc95e";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(x, baseY - 58, 44, 12, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, baseY - 2, 44, 10, 0, 0, Math.PI); ctx.stroke();
  // Zigzag rope tensioning.
  ctx.strokeStyle = "#fff3e0";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  for (let i = 0; i <= 8; i++) {
    const px = x - 40 + i * 10;
    const py = i % 2 ? baseY - 10 : baseY - 48;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  starShape(ctx, x, baseY - 29, 13, "#ffc95e");
  // Drumsticks resting on top.
  strokeLine(ctx, x - 30, baseY - 72, x + 6, baseY - 58, "#e8c9a0", 5);
  disc(ctx, x - 33, baseY - 74, 6.4, "#e8c9a0");
  strokeLine(ctx, x + 34, baseY - 74, x + 2, baseY - 57, "#e8c9a0", 5);
  disc(ctx, x + 37, baseY - 76, 6.4, "#e8c9a0");
}

function paintCandyCart(ctx, twin) {
  const x = 462, baseY = 512;
  ellipse(ctx, x + 46, baseY + 5, 62, 9, "rgba(0,0,0,0.45)");
  // Cotton-candy machine dome.
  fillRoundRect(ctx, x + 6, baseY - 96, 80, 62, 10, "rgba(200,230,255,0.3)");
  for (const [cx, cy, r, colour] of [[28, -74, 21, "#ff8ab0"], [52, -84, 24, "#ffb8c9"],
    [70, -70, 18, "#ff8ab0"], [44, -60, 19, "#ffd9e4"]]) {
    disc(ctx, x + cx, baseY + cy, r, colour);
  }
  ctx.strokeStyle = "#e8c88a";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(x + 6, baseY - 96, 80, 62, 10); ctx.stroke();
  // Striped awning (a difference: its colour).
  const stripe = twin ? "#63b8e0" : "#ff8ab0";
  for (let i = 0; i < 6; i++) {
    polygon(ctx, [[x + i * 16, baseY - 96], [x + 16 + i * 16, baseY - 96],
      [x + 46 + (i - 2.5) * 7, baseY - 130]], i % 2 ? "#fff3e0" : stripe);
    disc(ctx, x + 8 + i * 16, baseY - 94, 5.6, i % 2 ? "#fff3e0" : stripe);
  }
  disc(ctx, x + 46, baseY - 134, 5.6, "#ffc95e");
  fillRoundRect(ctx, x, baseY - 34, 92, 28, 7, "#7a3b8c");
  ctx.fillStyle = "#fff3e0";
  ctx.font = "bold 13px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("CANDY", x + 46, baseY - 16);
  disc(ctx, x + 24, baseY - 2, 14, "#2b2140");
  disc(ctx, x + 24, baseY - 2, 9, "#e8c88a");
  disc(ctx, x + 24, baseY - 2, 3.4, "#2b2140");
  strokeLine(ctx, x + 88, baseY - 26, x + 108, baseY - 46, "#e8c88a", 5);
  // A giant lollipop leaning on the cart.
  strokeLine(ctx, x - 8, baseY - 4, x - 22, baseY - 74, "#fff3e0", 6);
  disc(ctx, x - 25, baseY - 92, 21, "#e8544e");
  ctx.strokeStyle = "#fff3e0";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x - 25, baseY - 92, 14, 0.4, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x - 25, baseY - 92, 7, Math.PI * 1.2, Math.PI * 2.4);
  ctx.stroke();
}

// ------------------------------------------------------------------
// 20. Volcano Island — lava, a tiki and a very calm hut.
// ------------------------------------------------------------------
export function paintVolcano(ctx, variant) {
  const rand = seededRandom(998877);
  const twin = variant === "B";

  verticalSky(ctx, [[0, "#2c1a4e"], [0.42, "#6e2a5e"], [0.74, "#c84a5e"], [1, "#f28c4e"]], 600, 400);
  starField(ctx, rand, 80, 200, "#ffffff", 1.5);
  crescentMoon(ctx, 516, 78, 24, "#ffeec2", twin);
  // A little constellation (a difference: gone in B).
  if (!twin) {
    const stars = [[84, 70], [112, 92], [140, 76], [158, 104], [128, 118]];
    ctx.strokeStyle = "rgba(255,233,163,0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    stars.forEach(([sx, sy], i) => { if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy); });
    ctx.stroke();
    for (const [sx, sy] of stars) sparkle(ctx, sx, sy, 8, "#ffe9a3");
  }
  cloud(ctx, 330, 66, 0.6, "#8c4a6e", 0.75);
  cloud(ctx, 120, 170, 0.55, "#a85a6e", 0.7);

  // Sea and shore.
  const sea = ctx.createLinearGradient(0, 400, 0, 540);
  sea.addColorStop(0, "#2a6e8c");
  sea.addColorStop(1, "#173f5e");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 400, 600, 140);
  waterShimmer(ctx, rand, 406, 536, 250, ["#ffb36b", "#9fd0ea"]);
  const sand = ctx.createLinearGradient(0, 420, 0, 540);
  sand.addColorStop(0, "#e8c9a0");
  sand.addColorStop(1, "#c99a68");
  ctx.fillStyle = sand;
  ctx.beginPath();
  ctx.moveTo(120, 540);
  ctx.quadraticCurveTo(170, 446, 330, 438);
  ctx.quadraticCurveTo(490, 432, 600, 462);
  ctx.lineTo(600, 540);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(128, 532);
  ctx.quadraticCurveTo(176, 450, 330, 442);
  ctx.quadraticCurveTo(488, 436, 596, 464);
  ctx.stroke();

  paintVolcanoCone(ctx, twin, rand);
  // Palm behind the cone, coconuts and all (a difference).
  paintPalmSmall(ctx, 128, 392, 1.02, twin);
  // Toucan in the right palm (a difference: its beak).
  paintPalmSmall(ctx, 470, 404, 1.1, false);
  paintToucan(ctx, 446, 222, twin);
  paintHut(ctx, twin);
  paintTiki(ctx, twin);
  // A lantern on the path (a difference: its colour).
  strokeLine(ctx, 394, 486, 394, 416, "#4a3220", 6);
  polygon(ctx, [[380, 486], [408, 486], [401, 466], [387, 466]], "#4a3220");
  const lantern = twin ? "#7ae0c8" : "#ffc95e";
  glow(ctx, 394, 404, 42, lantern, 0.8);
  fillRoundRect(ctx, 382, 390, 24, 28, 6, lantern);
  disc(ctx, 390, 398, 4, "#ffffff");
  polygon(ctx, [[378, 392], [410, 392], [394, 376]], "#4a3220");
  // Stepping stones to the hut.
  for (const [sx, sy, sr] of [[356, 500, 22], [398, 512, 26], [446, 502, 22]]) {
    ellipse(ctx, sx, sy, sr, sr * 0.36, "#8a94a4");
    ellipse(ctx, sx - 4, sy - 3, sr * 0.6, sr * 0.2, "#a8b4c2");
  }
  // A crab on the sand (a difference: gone in B).
  if (!twin) paintCrabSmall(ctx, 332, 502, 0.95, "#e8544e");
  // Hibiscus cluster (a difference: its colour).
  paintHibiscus(ctx, 546, 512, twin ? "#63b8e0" : "#ff5ea8", rand);
  paintHibiscus(ctx, 206, 522, "#f28c2e", rand);
  // A little boat at anchor (a difference: its sail).
  paintBoat(ctx, twin);
  // Fireflies / embers drifting.
  for (let i = 0; i < 26; i++) {
    ctx.globalAlpha = 0.4 + rand() * 0.6;
    disc(ctx, 120 + rand() * 380, 180 + rand() * 280, 2 + rand() * 1.8, "#ffb36b");
  }
  ctx.globalAlpha = 1;
  finishPainting(ctx, rand, "rgba(40,12,40,0.28)");
}

function paintVolcanoCone(ctx, twin, rand) {
  const peakX = 252, peakY = 168, baseY = 452;
  // Cone with rocky shading.
  ctx.fillStyle = "#5e4452";
  ctx.beginPath();
  ctx.moveTo(peakX - 178, baseY);
  ctx.quadraticCurveTo(peakX - 96, 300, peakX - 40, peakY + 12);
  ctx.lineTo(peakX + 40, peakY + 12);
  ctx.quadraticCurveTo(peakX + 100, 300, peakX + 184, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,170,120,0.2)";
  ctx.beginPath();
  ctx.moveTo(peakX - 178, baseY);
  ctx.quadraticCurveTo(peakX - 96, 300, peakX - 40, peakY + 12);
  ctx.lineTo(peakX - 6, peakY + 12);
  ctx.quadraticCurveTo(peakX - 60, 320, peakX - 92, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(20,10,30,0.35)";
  ctx.beginPath();
  ctx.moveTo(peakX + 184, baseY);
  ctx.quadraticCurveTo(peakX + 100, 300, peakX + 40, peakY + 12);
  ctx.lineTo(peakX + 8, peakY + 12);
  ctx.quadraticCurveTo(peakX + 70, 320, peakX + 104, baseY);
  ctx.closePath();
  ctx.fill();
  // Rock strata.
  ctx.strokeStyle = "rgba(30,18,36,0.55)";
  ctx.lineWidth = 4;
  for (const [y, half] of [[258, 86], [322, 122], [388, 156]]) {
    ctx.beginPath();
    ctx.moveTo(peakX - half, y + 14);
    ctx.quadraticCurveTo(peakX, y - 8, peakX + half, y + 14);
    ctx.stroke();
  }
  for (let i = 0; i < 30; i++) {
    const t = rand();
    const rx = peakX + (rand() - 0.5) * (90 + t * 240);
    const ry = peakY + 40 + t * 240;
    ctx.globalAlpha = 0.35 + rand() * 0.45;
    ellipse(ctx, rx, ry, 9 + rand() * 13, 5 + rand() * 6,
      rand() > 0.5 ? "#7a5a68" : "#46303e");
  }
  ctx.globalAlpha = 1;
  // Crater with glowing lava pool.
  ellipse(ctx, peakX, peakY + 10, 52, 17, "#3a2432");
  glow(ctx, peakX, peakY + 8, 84, "#ff7a2e", 0.75);
  ellipse(ctx, peakX, peakY + 10, 42, 13, "#ff7a2e");
  ellipse(ctx, peakX - 8, peakY + 8, 26, 8.6, "#ffb340");
  ellipse(ctx, peakX + 14, peakY + 12, 15, 5.4, "#ffe9a3");
  for (const [bx, by, br] of [[-24, 4, 5], [6, 2, 6.4], [26, 6, 4.4]]) {
    disc(ctx, peakX + bx, peakY + by, br, "#ffd94e");
  }
  // Lava stream down the front (a difference: its colour).
  const lava = twin ? "#ff5ea8" : "#ff7a2e";
  const lavaCore = twin ? "#ffb8d9" : "#ffd94e";
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(peakX - 14, peakY + 16);
  ctx.bezierCurveTo(peakX - 26, 260, peakX + 22, 320, peakX + 2, 396);
  ctx.bezierCurveTo(peakX - 6, 428, peakX + 16, 444, peakX + 30, baseY + 4);
  ctx.lineTo(peakX + 58, baseY + 4);
  ctx.bezierCurveTo(peakX + 40, 420, peakX + 34, 380, peakX + 30, 322);
  ctx.bezierCurveTo(peakX + 26, 262, peakX + 16, 220, peakX + 14, peakY + 16);
  ctx.closePath();
  ctx.clip();
  const lavaGrad = ctx.createLinearGradient(0, peakY, 0, baseY);
  lavaGrad.addColorStop(0, lavaCore);
  lavaGrad.addColorStop(0.4, lava);
  lavaGrad.addColorStop(1, twin ? "#c8287a" : "#d84a1e");
  ctx.fillStyle = lavaGrad;
  ctx.fillRect(peakX - 60, peakY, 140, baseY - peakY + 10);
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (let i = 0; i < 5; i++) {
    const lx = peakX - 2 + i * 9;
    ctx.beginPath();
    ctx.moveTo(lx, peakY + 34 + i * 22);
    ctx.quadraticCurveTo(lx + 12, 310, lx + 6, 430);
    ctx.stroke();
  }
  ctx.restore();
  glow(ctx, peakX + 16, 320, 90, lava, 0.4);
  // Lava pool at the foot.
  ellipse(ctx, peakX + 44, baseY + 6, 52, 11, twin ? "#c8287a" : "#d84a1e");
  ellipse(ctx, peakX + 44, baseY + 4, 38, 8, lava);
  ellipse(ctx, peakX + 36, baseY + 3, 20, 5, lavaCore);
  // Smoke: a ring in A (a difference), a plain plume in B.
  if (!twin) {
    ctx.save();
    ctx.strokeStyle = "rgba(232,220,244,0.9)";
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.ellipse(peakX, 96, 44, 17, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(peakX, 96, 44, 17, 0, Math.PI * 1.05, Math.PI * 1.75);
    ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 4; i++) {
      ctx.globalAlpha = 0.55 - i * 0.1;
      disc(ctx, peakX + (i % 2 ? 9 : -9), peakY - 24 - i * 15, 11 + i * 3.4, "#cbb8dc");
    }
    ctx.globalAlpha = 1;
  } else {
    for (let i = 0; i < 6; i++) {
      ctx.globalAlpha = 0.7 - i * 0.09;
      disc(ctx, peakX + i * 12, peakY - 26 - i * 18, 12 + i * 4.6, "#cbb8dc");
    }
    ctx.globalAlpha = 1;
  }
  // Sparks.
  for (let i = 0; i < 16; i++) {
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    disc(ctx, peakX + (rand() - 0.5) * 90, peakY - 14 - rand() * 66, 2.2, "#ffb340");
  }
  ctx.globalAlpha = 1;
}

function paintPalmSmall(ctx, baseX, baseY, s, noCoconuts) {
  ctx.save();
  ctx.translate(baseX, baseY);
  ctx.scale(s, s);
  ellipse(ctx, 10, 6, 52, 9, "rgba(90,50,40,0.4)");
  ctx.strokeStyle = "#7a5230";
  ctx.lineWidth = 15;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(4, -104, 28, -188);
  ctx.stroke();
  const topX = 28, topY = -192;
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI * 0.94 + (i / 7) * Math.PI * 0.98;
    const ex = topX + Math.cos(a) * 84, ey = topY + Math.sin(a) * 54 + 30;
    ctx.strokeStyle = i % 2 ? "#1d7d4e" : "#2c9d5e";
    ctx.lineWidth = 8.4;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(topX + Math.cos(a) * 54, topY + Math.sin(a) * 46 - 20, ex, ey);
    ctx.stroke();
  }
  if (!noCoconuts) {
    disc(ctx, topX - 11, topY + 15, 9.4, "#6e4a2c");
    disc(ctx, topX + 9, topY + 17, 9.4, "#7a5230");
    disc(ctx, topX - 1, topY + 26, 8.6, "#5e3f24");
  }
  ctx.restore();
}

function paintToucan(ctx, x, y, twin) {
  ctx.save();
  ctx.translate(x, y);
  strokeLine(ctx, -34, 34, 36, 26, "#5e4030", 7);
  polygon(ctx, [[-6, 8], [-20, 52], [-9, 54], [4, 12]], "#2b2140");  // tail
  ellipse(ctx, 0, 0, 17, 24, "#2b2140", 0.2);
  ellipse(ctx, 7, 4, 10, 16, "#fff6e6", 0.2);                        // bib
  ellipse(ctx, -8, 0, 9, 18, "#3d2c5e", 0.35);                       // wing
  disc(ctx, 12, -26, 13, "#2b2140");
  ellipse(ctx, 16, -22, 8, 10, "#fff6e6");
  // The great beak (a difference: its colour).
  const beak = twin ? "#63b8e0" : "#f28c2e";
  ctx.fillStyle = beak;
  ctx.beginPath();
  ctx.moveTo(20, -34);
  ctx.quadraticCurveTo(58, -36, 66, -20);
  ctx.quadraticCurveTo(44, -14, 22, -18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = twin ? "#2a6e9e" : "#e02e4e";
  ctx.beginPath();
  ctx.moveTo(52, -31);
  ctx.quadraticCurveTo(62, -28, 66, -20);
  ctx.quadraticCurveTo(56, -17, 48, -19);
  ctx.closePath();
  ctx.fill();
  polygon(ctx, [[21, -17], [44, -14], [22, -8]], "#f2c49b");
  disc(ctx, 17, -28, 3.6, "#ffffff");
  disc(ctx, 17.8, -28, 2, "#241a42");
  disc(ctx, 21, -20, 4, "rgba(255,150,110,0.55)");
  strokeLine(ctx, -2, 22, -2, 31, "#8a94a8", 3.2);
  strokeLine(ctx, 8, 22, 8, 30, "#8a94a8", 3.2);
  ctx.restore();
}

function paintHut(ctx, twin) {
  const x = 452, baseY = 478;
  ellipse(ctx, x + 40, baseY + 6, 84, 11, "rgba(90,50,40,0.45)");
  // Stilts.
  for (const sx of [-38, 0, 38]) {
    strokeLine(ctx, x + 40 + sx, baseY, x + 40 + sx, baseY - 34, "#6e4a2c", 8);
  }
  // Bamboo walls.
  ctx.fillStyle = "#d8a86e";
  ctx.fillRect(x - 16, baseY - 112, 112, 80);
  ctx.strokeStyle = "rgba(140,95,50,0.7)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(x - 8 + i * 15, baseY - 112);
    ctx.lineTo(x - 8 + i * 15, baseY - 32);
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(255,240,210,0.4)";
  ctx.fillRect(x - 16, baseY - 112, 30, 80);
  // Thatched roof.
  ctx.fillStyle = "#b57f45";
  ctx.beginPath();
  ctx.moveTo(x - 38, baseY - 104);
  ctx.quadraticCurveTo(x + 40, baseY - 178, x + 118, baseY - 104);
  ctx.quadraticCurveTo(x + 40, baseY - 124, x - 38, baseY - 104);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(120,78,36,0.8)";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  for (let i = 0; i < 11; i++) {
    const tx = x - 30 + i * 14;
    ctx.beginPath();
    ctx.moveTo(tx + 8, baseY - 128 - Math.sin((i / 10) * Math.PI) * 26);
    ctx.lineTo(tx, baseY - 104);
    ctx.stroke();
  }
  disc(ctx, x + 40, baseY - 150, 7, "#8a6238");
  // Window (a difference: dark in B) and door.
  windowPane(ctx, x + 2, baseY - 96, 30, 36, !twin, "#7a5230");
  fillRoundRect(ctx, x + 52, baseY - 98, 36, 66, 14, "#7a4a2c");
  disc(ctx, x + 80, baseY - 66, 3.4, "#ffc95e");
  // Flower box and a surfboard leaning by the wall.
  fillRoundRect(ctx, x, baseY - 58, 34, 10, 4, "#7a5230");
  for (let i = 0; i < 4; i++) disc(ctx, x + 6 + i * 8, baseY - 62, 4.4,
    ["#ff5ea8", "#ffc95e", "#ff8ab0", "#f28c2e"][i]);
  ctx.save();
  ctx.translate(x + 108, baseY - 52);
  ctx.rotate(0.24);
  ellipse(ctx, 0, 0, 15, 54, "#2a9d8f");
  ellipse(ctx, 0, -8, 9, 42, "#7ae0c8");
  ellipse(ctx, 0, -16, 4.6, 30, "#fff3e0");
  ctx.restore();
  // Ladder.
  strokeLine(ctx, x + 58, baseY, x + 66, baseY - 34, "#8a6238", 5);
  strokeLine(ctx, x + 82, baseY, x + 88, baseY - 34, "#8a6238", 5);
  for (let i = 0; i < 3; i++) {
    strokeLine(ctx, x + 60 + i * 2.4, baseY - 9 - i * 9, x + 84 + i * 1.8, baseY - 9 - i * 9,
      "#8a6238", 4.4);
  }
}

function paintTiki(ctx, twin) {
  const x = 96, baseY = 512;
  ellipse(ctx, x, baseY + 5, 44, 9, "rgba(60,30,40,0.5)");
  // Carved post.
  fillRoundRect(ctx, x - 27, baseY - 128, 54, 128, 16, "#7a4a2c");
  ctx.fillStyle = "rgba(255,214,170,0.22)";
  ctx.fillRect(x - 27, baseY - 128, 16, 128);
  // Headdress feathers.
  const featherColours = ["#e8544e", "#f2a541", "#57c86e", "#63b8e0", "#9a5fd0"];
  featherColours.forEach((colour, i) => {
    const a = -Math.PI / 2 + (i - 2) * 0.42;
    ellipse(ctx, x + Math.cos(a) * 34, baseY - 132 + Math.sin(a) * 30, 9, 24, colour, a + Math.PI / 2);
  });
  fillRoundRect(ctx, x - 29, baseY - 136, 58, 15, 7, "#5e3a20");
  disc(ctx, x, baseY - 128, 6.4, "#ffc95e");
  // Eyes (a difference: they glow in A, sleep in B).
  if (twin) {
    ctx.strokeStyle = "#3a2412";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(x - 14, baseY - 104, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 14, baseY - 104, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  } else {
    glow(ctx, x - 14, baseY - 102, 22, "#ffc95e", 0.85);
    glow(ctx, x + 14, baseY - 102, 22, "#ffc95e", 0.85);
    ellipse(ctx, x - 14, baseY - 102, 8.6, 10, "#ffc95e");
    ellipse(ctx, x + 14, baseY - 102, 8.6, 10, "#ffc95e");
    disc(ctx, x - 14, baseY - 102, 3.6, "#3a2412");
    disc(ctx, x + 14, baseY - 102, 3.6, "#3a2412");
  }
  // Brows, nose, grinning mouth with teeth.
  strokeLine(ctx, x - 24, baseY - 118, x - 4, baseY - 112, "#5e3a20", 6);
  strokeLine(ctx, x + 24, baseY - 118, x + 4, baseY - 112, "#5e3a20", 6);
  polygon(ctx, [[x - 6, baseY - 96], [x + 6, baseY - 96], [x + 9, baseY - 76], [x - 9, baseY - 76]], "#96622f");
  fillRoundRect(ctx, x - 20, baseY - 68, 40, 24, 9, "#4a2c16");
  ctx.fillStyle = "#fff6e6";
  for (let i = 0; i < 4; i++) ctx.fillRect(x - 17 + i * 9.4, baseY - 66, 7, 10);
  for (let i = 0; i < 4; i++) ctx.fillRect(x - 17 + i * 9.4, baseY - 54, 7, 8);
  // Carved belly pattern and arms.
  ctx.strokeStyle = "#5e3a20";
  ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.arc(x, baseY - 26, 15, 0, Math.PI * 2); ctx.stroke();
  starShape(ctx, x, baseY - 26, 9, "#ffc95e");
  strokeLine(ctx, x - 27, baseY - 84, x - 42, baseY - 48, "#7a4a2c", 11);
  strokeLine(ctx, x + 27, baseY - 84, x + 42, baseY - 48, "#7a4a2c", 11);
  disc(ctx, x - 43, baseY - 44, 8, "#96622f");
  disc(ctx, x + 43, baseY - 44, 8, "#96622f");
  // Grass skirt.
  ctx.strokeStyle = "#57a86e";
  ctx.lineWidth = 4.4;
  ctx.lineCap = "round";
  for (let i = 0; i < 9; i++) {
    const sx = x - 26 + i * 6.5;
    ctx.beginPath();
    ctx.moveTo(sx, baseY - 12);
    ctx.quadraticCurveTo(sx + 3, baseY + 2, sx + (i % 2 ? 7 : -3), baseY + 8);
    ctx.stroke();
  }
}

function paintCrabSmall(ctx, x, y, s, colour) {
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

function paintHibiscus(ctx, x, baseY, colour, rand) {
  for (const [hx, hy, s] of [[-26, -26, 1], [2, -40, 1.15], [28, -22, 0.9]]) {
    ellipse(ctx, x + hx - 12, baseY + hy + 12, 13, 6.4, "#2c7d52", -0.6);
    ellipse(ctx, x + hx + 12, baseY + hy + 14, 13, 6.4, "#35935f", 0.6);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ellipse(ctx, x + hx + Math.cos(a) * 11 * s, baseY + hy + Math.sin(a) * 11 * s,
        10 * s, 7 * s, colour, a);
    }
    disc(ctx, x + hx, baseY + hy, 5.4 * s, "#ffd94e");
    strokeLine(ctx, x + hx, baseY + hy, x + hx + 12 * s, baseY + hy - 8 * s, "#ffd94e", 3);
    disc(ctx, x + hx + 13 * s, baseY + hy - 9 * s, 3.4, "#ff8ab0");
  }
  for (let i = 0; i < 8; i++) {
    ctx.globalAlpha = 0.5 + rand() * 0.5;
    ellipse(ctx, x - 40 + rand() * 80, baseY - 4 + rand() * 8, 6, 3.4, colour, rand());
  }
  ctx.globalAlpha = 1;
}

function paintBoat(ctx, twin) {
  const x = 112, y = 468;
  ellipse(ctx, x, y + 30, 78, 10, "rgba(10,40,70,0.5)");
  strokeLine(ctx, x, y - 6, x, y - 104, "#5e3a20", 6);
  // Sail (a difference: its colour).
  const sail = twin ? "#63b8e0" : "#fff3e0";
  ctx.fillStyle = sail;
  ctx.beginPath();
  ctx.moveTo(x + 5, y - 100);
  ctx.quadraticCurveTo(x + 52, y - 64, x + 44, y - 18);
  ctx.lineTo(x + 5, y - 18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = twin ? "#2a6e9e" : "#e8544e";
  ctx.beginPath();
  ctx.moveTo(x + 5, y - 100);
  ctx.quadraticCurveTo(x + 30, y - 76, x + 34, y - 46);
  ctx.lineTo(x + 5, y - 46);
  ctx.closePath();
  ctx.fill();
  polygon(ctx, [[x - 5, y - 88], [x - 5, y - 20], [x - 38, y - 20]], "#ffd9e4");
  polygon(ctx, [[x, y - 104], [x + 30, y - 97], [x, y - 89]], "#ff5ea8");
  // Hull.
  ctx.fillStyle = "#8a4f2e";
  ctx.beginPath();
  ctx.moveTo(x - 62, y - 14);
  ctx.lineTo(x + 62, y - 14);
  ctx.quadraticCurveTo(x + 48, y + 22, x + 20, y + 27);
  ctx.lineTo(x - 20, y + 27);
  ctx.quadraticCurveTo(x - 48, y + 22, x - 62, y - 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffc95e";
  ctx.fillRect(x - 62, y - 18, 124, 7);
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  ctx.fillRect(x - 54, y + 2, 108, 5.4);
  // A fisher with a rod.
  personFigure(ctx, x - 26, y - 12, 0.72, "#2a9d8f", { hat: "cap", hatColour: "#ffc95e" });
  strokeLine(ctx, x - 18, y - 52, x + 44, y - 84, "#5e4030", 3.4);
  ctx.strokeStyle = "rgba(255,255,255,0.8)";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x + 44, y - 84);
  ctx.quadraticCurveTo(x + 52, y - 40, x + 50, y + 16);
  ctx.stroke();
  disc(ctx, x + 50, y + 18, 3.6, "#e8544e");
  // Crates of fish.
  fillRoundRect(ctx, x + 22, y - 32, 34, 20, 4, "#a8743c");
  ellipse(ctx, x + 34, y - 34, 11, 5, "#63b8e0", -0.4);
  ellipse(ctx, x + 46, y - 36, 10, 4.6, "#9fd0ea", 0.4);
}

// ------------------------------------------------------------------
// 21. The Moon Landing — one small step, twelve differences.
// ------------------------------------------------------------------
export function paintMoon(ctx, variant) {
  const rand = seededRandom(19690720);
  const twin = variant === "B";

  verticalSky(ctx, [[0, "#05081f"], [0.55, "#0d1440"], [1, "#1b2450"]], 600, 400);
  starField(ctx, rand, 220, 380, "#ffffff", 1.8);
  // A ringed planet (a difference: the ring vanishes in B).
  glow(ctx, 104, 96, 86, "#63b8e0", 0.45);
  disc(ctx, 104, 96, 40, "#63b8e0");
  ctx.save();
  ctx.beginPath(); ctx.arc(104, 96, 40, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = "#57c86e";
  ellipse(ctx, 88, 82, 24, 14, "#57c86e", -0.4);
  ellipse(ctx, 122, 112, 20, 12, "#57c86e", 0.5);
  ellipse(ctx, 96, 118, 13, 8, "#7ae0a0", 0.2);
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ellipse(ctx, 84, 104, 22, 6, "rgba(255,255,255,0.75)", -0.3);
  ellipse(ctx, 124, 84, 18, 5.4, "rgba(255,255,255,0.7)", 0.25);
  const shade = ctx.createLinearGradient(64, 0, 144, 0);
  shade.addColorStop(0, "rgba(255,255,255,0.3)");
  shade.addColorStop(0.55, "rgba(0,0,20,0)");
  shade.addColorStop(1, "rgba(0,0,30,0.55)");
  ctx.fillStyle = shade;
  ctx.fillRect(64, 56, 80, 80);
  ctx.restore();
  if (!twin) {
    ctx.save();
    ctx.translate(104, 96);
    ctx.rotate(-0.32);
    ctx.strokeStyle = "rgba(255,217,138,0.9)";
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.ellipse(0, 0, 68, 17, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,243,207,0.75)";
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.ellipse(0, 0, 80, 21, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  // A shooting star (a difference: gone in B).
  if (!twin) {
    const grad = ctx.createLinearGradient(316, 66, 238, 106);
    grad.addColorStop(0, "rgba(255,233,163,0.95)");
    grad.addColorStop(1, "rgba(255,233,163,0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 4.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(316, 66);
    ctx.lineTo(238, 106);
    ctx.stroke();
    sparkle(ctx, 316, 66, 12, "#ffffff");
    disc(ctx, 316, 66, 3.6, "#ffffff");
  }
  paintSatellite(ctx, twin);
  // A tiny distant rocket trail.
  ctx.strokeStyle = "rgba(190,225,255,0.5)";
  ctx.lineWidth = 3;
  ctx.setLineDash([3, 8]);
  ctx.beginPath();
  ctx.moveTo(196, 250);
  ctx.quadraticCurveTo(258, 196, 340, 210);
  ctx.stroke();
  ctx.setLineDash([]);
  sparkle(ctx, 346, 211, 7, "#bfe8ff");

  // The lunar surface.
  const ground = ctx.createLinearGradient(0, 368, 0, 540);
  ground.addColorStop(0, "#c8cede");
  ground.addColorStop(1, "#8a94a8");
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.moveTo(0, 396);
  ctx.quadraticCurveTo(160, 366, 330, 386);
  ctx.quadraticCurveTo(480, 402, 600, 384);
  ctx.lineTo(600, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  // Craters.
  for (const [cx, cy, cr] of [[96, 512, 52], [262, 522, 38], [520, 524, 46], [180, 448, 26], [430, 452, 30]]) {
    ellipse(ctx, cx, cy, cr, cr * 0.3, "#7a8498");
    ellipse(ctx, cx, cy - 3, cr * 0.82, cr * 0.22, "#9aa4b8");
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, cy - 4, cr * 0.9, cr * 0.26, 0, Math.PI * 1.08, Math.PI * 1.72);
    ctx.stroke();
  }
  for (let i = 0; i < 70; i++) {
    ctx.globalAlpha = 0.3 + rand() * 0.5;
    ellipse(ctx, rand() * 600, 400 + rand() * 134, 3 + rand() * 7, 2 + rand() * 3,
      rand() > 0.5 ? "#e8eefc" : "#6e788e");
  }
  ctx.globalAlpha = 1;
  // A gem glinting in the big crater (a difference: its colour).
  const gem = twin ? "#57c86e" : "#ff5ea8";
  polygon(ctx, [[96, 484], [112, 502], [96, 518], [80, 502]], gem);
  polygon(ctx, [[96, 484], [112, 502], [96, 502]], "rgba(255,255,255,0.45)");
  sparkle(ctx, 114, 488, 8, "#ffffff");
  glow(ctx, 96, 502, 30, gem, 0.5);

  paintRocket(ctx, twin);
  paintAstronaut(ctx, twin);
  paintRover(ctx, twin);
  // Crystals (a difference: their colour).
  paintCrystals(ctx, 222, 508, twin ? "#ff8ab0" : "#7ae0c8");
  paintCrystals(ctx, 566, 470, "#c8a8ff");
  // An alien plant waving (a difference: its colour).
  paintAlienPlant(ctx, 542, 512, twin ? "#63b8e0" : "#57c86e");
  // The astronaut's cat, in its own little helmet (a difference:
  // gone in B).
  if (!twin) paintSpaceCat(ctx, 398, 472);
  // Footprints trailing from the rocket.
  ctx.fillStyle = "rgba(90,100,124,0.6)";
  for (let i = 0; i < 8; i++) {
    ellipse(ctx, 436 - i * 17, 500 - i * 3 + (i % 2) * 8, 7, 4.4, "rgba(90,100,124,0.6)", 0.4);
  }
  finishPainting(ctx, rand, "rgba(4,6,26,0.34)");
}

function paintSatellite(ctx, twin) {
  const x = 432, y = 108;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.5);
  // Solar wings.
  for (const side of [-1, 1]) {
    fillRoundRect(ctx, side > 0 ? 26 : -96, -17, 70, 34, 6, "#2a4a8c");
    ctx.strokeStyle = "rgba(160,205,255,0.8)";
    ctx.lineWidth = 2.4;
    for (let i = 1; i < 4; i++) {
      const gx = (side > 0 ? 26 : -96) + i * 17.5;
      ctx.beginPath(); ctx.moveTo(gx, -17); ctx.lineTo(gx, 17); ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(side > 0 ? 26 : -96, 0);
    ctx.lineTo(side > 0 ? 96 : -26, 0);
    ctx.stroke();
    strokeLine(ctx, side * 12, 0, side * 26, 0, "#c8cede", 6);
  }
  // Body.
  fillRoundRect(ctx, -24, -26, 48, 52, 10, "#d8dee8");
  fillRoundRect(ctx, -24, -26, 48, 15, 7, "#ffc95e");
  disc(ctx, 0, 6, 10, "#2b3a5e");
  disc(ctx, 0, 6, 6, "#63b8e0");
  disc(ctx, -2.4, 3.6, 2.2, "#ffffff");
  // Dish (a difference: its colour).
  const dish = twin ? "#ff8ab0" : "#f4f8ff";
  ctx.fillStyle = dish;
  ctx.beginPath();
  ctx.arc(0, 44, 24, Math.PI * 0.08, Math.PI * 0.92);
  ctx.quadraticCurveTo(0, 34, -24, 44);
  ctx.closePath();
  ctx.fill();
  strokeLine(ctx, 0, 30, 0, 50, "#8a94a8", 4);
  disc(ctx, 0, 52, 4.6, "#e8544e");
  // Signal waves.
  ctx.strokeStyle = "rgba(122,224,200,0.8)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, 52, 14 + i * 11, Math.PI * 0.24, Math.PI * 0.76);
    ctx.stroke();
  }
  ctx.restore();
}

function paintRocket(ctx, twin) {
  const x = 478, baseY = 486;
  ellipse(ctx, x, baseY + 8, 84, 13, "rgba(70,80,104,0.55)");
  // Landing legs.
  ctx.strokeStyle = "#8a94a8";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 30, baseY - 66); ctx.lineTo(x - 58, baseY - 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 30, baseY - 66); ctx.lineTo(x + 58, baseY - 2); ctx.stroke();
  ellipse(ctx, x - 60, baseY + 1, 17, 6, "#6e788e");
  ellipse(ctx, x + 60, baseY + 1, 17, 6, "#6e788e");
  // Fins (a difference: their colour).
  const fin = twin ? "#2a9d8f" : "#e8544e";
  polygon(ctx, [[x - 34, baseY - 118], [x - 66, baseY - 40], [x - 34, baseY - 44]], fin);
  polygon(ctx, [[x + 34, baseY - 118], [x + 66, baseY - 40], [x + 34, baseY - 44]], fin);
  polygon(ctx, [[x - 10, baseY - 96], [x + 10, baseY - 96], [x + 16, baseY - 40], [x - 16, baseY - 40]], fin);
  // Body.
  const body = ctx.createLinearGradient(x - 38, 0, x + 38, 0);
  body.addColorStop(0, "#aab4c8");
  body.addColorStop(0.35, "#f4f8ff");
  body.addColorStop(1, "#8a94a8");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(x - 37, baseY - 44);
  ctx.lineTo(x - 37, baseY - 196);
  ctx.quadraticCurveTo(x - 37, baseY - 272, x, baseY - 302);
  ctx.quadraticCurveTo(x + 37, baseY - 272, x + 37, baseY - 196);
  ctx.lineTo(x + 37, baseY - 44);
  ctx.closePath();
  ctx.fill();
  // Nose cone and stripes.
  ctx.fillStyle = "#e8544e";
  ctx.beginPath();
  ctx.moveTo(x - 34, baseY - 238);
  ctx.quadraticCurveTo(x - 28, baseY - 284, x, baseY - 302);
  ctx.quadraticCurveTo(x + 28, baseY - 284, x + 34, baseY - 238);
  ctx.quadraticCurveTo(x, baseY - 224, x - 34, baseY - 238);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffc95e";
  ctx.fillRect(x - 37, baseY - 96, 74, 13);
  ctx.fillStyle = "#63b8e0";
  ctx.fillRect(x - 37, baseY - 66, 74, 9);
  // Porthole (a difference: dark in B).
  disc(ctx, x, baseY - 196, 21, "#8a94a8");
  disc(ctx, x, baseY - 196, 16.4, twin ? "#1d2a4e" : "#bfe8ff");
  if (!twin) {
    disc(ctx, x, baseY - 192, 8.6, "#f2c49b");
    ctx.fillStyle = "#5e4030";
    ctx.beginPath(); ctx.arc(x, baseY - 197, 8.8, Math.PI, 0); ctx.closePath(); ctx.fill();
    disc(ctx, x + 3.4, baseY - 191, 1.7, "#241a42");
    ellipse(ctx, x - 6, baseY - 204, 7, 3.6, "rgba(255,255,255,0.8)", -0.6);
  } else {
    ellipse(ctx, x - 6, baseY - 204, 7, 3.6, "rgba(160,205,255,0.5)", -0.6);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    disc(ctx, x + Math.cos(a) * 18.6, baseY - 196 + Math.sin(a) * 18.6, 2, "#5e6e8c");
  }
  // Ladder and a name plate.
  ctx.strokeStyle = "#8a94a8";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x - 26, baseY - 160); ctx.lineTo(x - 26, baseY - 50); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 12, baseY - 160); ctx.lineTo(x - 12, baseY - 50); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    strokeLine(ctx, x - 26, baseY - 148 + i * 18, x - 12, baseY - 148 + i * 18, "#8a94a8", 3.6);
  }
  fillRoundRect(ctx, x + 6, baseY - 150, 27, 34, 5, "#2b3a5e");
  starShape(ctx, x + 19.5, baseY - 139, 8.6, "#ffc95e");
  ctx.fillStyle = "#fff3e0";
  ctx.font = "bold 8.6px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("TW-1", x + 19.5, baseY - 122);
  // Engine bell, cooling.
  polygon(ctx, [[x - 17, baseY - 44], [x + 17, baseY - 44], [x + 24, baseY - 16], [x - 24, baseY - 16]], "#5e6e8c");
  ellipse(ctx, x, baseY - 15, 24, 6.4, "#3a445c");
  glow(ctx, x, baseY - 12, 30, "#ffb36b", 0.35);
}

function paintAstronaut(ctx, twin) {
  const x = 302, baseY = 488;
  ellipse(ctx, x, baseY + 6, 52, 9, "rgba(70,80,104,0.55)");
  // Flag planted beside her (a difference: its emblem).
  strokeLine(ctx, 356, baseY, 356, baseY - 168, "#c8cede", 5);
  disc(ctx, 356, baseY - 172, 5.4, "#ffc95e");
  const flagWave = ctx.createLinearGradient(356, 0, 424, 0);
  flagWave.addColorStop(0, "#e8544e");
  flagWave.addColorStop(0.5, "#ff7a6e");
  flagWave.addColorStop(1, "#c8283c");
  ctx.fillStyle = flagWave;
  ctx.beginPath();
  ctx.moveTo(356, baseY - 168);
  ctx.quadraticCurveTo(390, baseY - 180, 424, baseY - 164);
  ctx.quadraticCurveTo(390, baseY - 148, 356, baseY - 128);
  ctx.closePath();
  ctx.fill();
  if (twin) crescentMoon(ctx, 388, baseY - 152, 13, "#fff3cf", false);
  else starShape(ctx, 388, baseY - 152, 15, "#fff3cf");
  ellipse(ctx, 356, baseY + 2, 20, 6, "#7a8498");
  // Legs and boots.
  fillRoundRect(ctx, x - 27, baseY - 66, 21, 58, 10, "#e8eefc");
  fillRoundRect(ctx, x + 7, baseY - 66, 21, 58, 10, "#d8dee8");
  fillRoundRect(ctx, x - 32, baseY - 16, 30, 16, 7, "#8a94a8");
  fillRoundRect(ctx, x + 4, baseY - 16, 30, 16, 7, "#8a94a8");
  ctx.fillStyle = "#e8544e";
  ctx.fillRect(x - 27, baseY - 40, 21, 8);
  ctx.fillRect(x + 7, baseY - 40, 21, 8);
  // Torso with chest pack.
  fillRoundRect(ctx, x - 34, baseY - 140, 68, 80, 20, "#f4f8ff");
  fillRoundRect(ctx, x - 34, baseY - 140, 68, 22, 11, "rgba(190,210,240,0.7)");
  fillRoundRect(ctx, x - 22, baseY - 116, 44, 38, 9, "#d8dee8");
  disc(ctx, x - 11, baseY - 104, 6, "#e8544e");
  disc(ctx, x + 4, baseY - 104, 6, "#57c86e");
  disc(ctx, x + 16, baseY - 104, 4.6, "#63b8e0");
  fillRoundRect(ctx, x - 16, baseY - 92, 32, 9, 4, "#2b3a5e");
  ctx.fillStyle = "#7ae0c8";
  ctx.fillRect(x - 13, baseY - 90, 18, 5);
  // Belt and hose.
  ctx.fillStyle = "#8a94a8";
  ctx.fillRect(x - 34, baseY - 72, 68, 10);
  disc(ctx, x, baseY - 67, 7, "#ffc95e");
  ctx.strokeStyle = "#aab4c8";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 20, baseY - 84);
  ctx.quadraticCurveTo(x + 46, baseY - 104, x + 40, baseY - 140);
  ctx.stroke();
  // Backpack.
  fillRoundRect(ctx, x - 52, baseY - 146, 24, 76, 10, "#c8cede");
  fillRoundRect(ctx, x - 48, baseY - 138, 16, 30, 6, "#63b8e0");
  disc(ctx, x - 40, baseY - 88, 5.4, "#e8544e");
  // Arms: one waving, one holding the flag pole.
  ctx.strokeStyle = "#f4f8ff";
  ctx.lineWidth = 19;
  ctx.beginPath();
  ctx.moveTo(x - 30, baseY - 128);
  ctx.quadraticCurveTo(x - 58, baseY - 150, x - 62, baseY - 186);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 30, baseY - 128);
  ctx.quadraticCurveTo(x + 52, baseY - 118, 354, baseY - 104);
  ctx.stroke();
  disc(ctx, x - 62, baseY - 192, 12, "#e8544e");
  disc(ctx, 354, baseY - 102, 11, "#e8544e");
  // Scarf (a difference: its colour) streaming in no wind at all.
  const scarf = twin ? "#57c86e" : "#ff8ab0";
  polygon(ctx, [[x - 16, baseY - 146], [x + 18, baseY - 146], [x + 14, baseY - 130], [x - 12, baseY - 130]], scarf);
  polygon(ctx, [[x - 14, baseY - 140], [x - 52, baseY - 128], [x - 56, baseY - 112], [x - 12, baseY - 128]], scarf);
  // Helmet with a smiling face inside.
  disc(ctx, x, baseY - 172, 37, "rgba(190,225,255,0.35)");
  disc(ctx, x, baseY - 170, 26, "#f2c49b");
  ctx.fillStyle = "#5e4030";
  ctx.beginPath(); ctx.arc(x, baseY - 178, 26.4, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath(); ctx.fill();
  disc(ctx, x - 24, baseY - 162, 8, "#5e4030");
  disc(ctx, x + 24, baseY - 162, 8, "#5e4030");
  disc(ctx, x - 9, baseY - 170, 3.4, "#241a42");
  disc(ctx, x + 9, baseY - 170, 3.4, "#241a42");
  disc(ctx, x - 7.8, baseY - 171.4, 1.3, "#ffffff");
  disc(ctx, x + 10.2, baseY - 171.4, 1.3, "#ffffff");
  ctx.strokeStyle = "rgba(160,70,70,0.9)";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, baseY - 162, 9, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  disc(ctx, x - 16, baseY - 160, 5.4, "rgba(255,140,140,0.65)");
  disc(ctx, x + 16, baseY - 160, 5.4, "rgba(255,140,140,0.65)");
  ctx.strokeStyle = "#f4f8ff";
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(x, baseY - 172, 37, 0, Math.PI * 2); ctx.stroke();
  ellipse(ctx, x - 16, baseY - 192, 15, 7, "rgba(255,255,255,0.75)", -0.6);
  disc(ctx, x + 34, baseY - 186, 7, "#ffc95e");
  glow(ctx, x + 34, baseY - 186, 20, "#ffc95e", 0.6);
}

function paintRover(ctx, twin) {
  const x = 140, baseY = 492;
  ellipse(ctx, x, baseY + 6, 92, 11, "rgba(70,80,104,0.55)");
  // Wheels with hubcaps.
  for (const wx of [-62, 0, 62]) {
    disc(ctx, x + wx, baseY - 22, 24, "#3a445c");
    disc(ctx, x + wx, baseY - 22, 16, "#5e6e8c");
    disc(ctx, x + wx, baseY - 22, 7, "#ffc95e");
    ctx.strokeStyle = "#2b3448";
    ctx.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(x + wx + Math.cos(a) * 8, baseY - 22 + Math.sin(a) * 8);
      ctx.lineTo(x + wx + Math.cos(a) * 15, baseY - 22 + Math.sin(a) * 15);
      ctx.stroke();
    }
  }
  // Chassis and deck.
  ctx.strokeStyle = "#8a94a8";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 62, baseY - 40); ctx.lineTo(x - 40, baseY - 66); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 62, baseY - 40); ctx.lineTo(x + 40, baseY - 66); ctx.stroke();
  fillRoundRect(ctx, x - 78, baseY - 96, 156, 36, 12, "#d8dee8");
  fillRoundRect(ctx, x - 78, baseY - 96, 156, 13, 6, "#ffc95e");
  // Solar panel on the deck.
  ctx.save();
  ctx.translate(x - 34, baseY - 112);
  ctx.rotate(-0.16);
  fillRoundRect(ctx, -52, -17, 104, 34, 6, "#2a4a8c");
  ctx.strokeStyle = "rgba(160,205,255,0.85)";
  ctx.lineWidth = 2.4;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(-52 + i * 20.8, -17); ctx.lineTo(-52 + i * 20.8, 17); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(-52, 0); ctx.lineTo(52, 0); ctx.stroke();
  ctx.restore();
  strokeLine(ctx, x - 34, baseY - 96, x - 34, baseY - 106, "#8a94a8", 7);
  // Camera mast with eyes.
  strokeLine(ctx, x + 52, baseY - 96, x + 52, baseY - 150, "#8a94a8", 8);
  fillRoundRect(ctx, x + 28, baseY - 176, 52, 30, 10, "#f4f8ff");
  disc(ctx, x + 44, baseY - 161, 8.6, "#2b3a5e");
  disc(ctx, x + 66, baseY - 161, 8.6, "#2b3a5e");
  disc(ctx, x + 44, baseY - 161, 4.4, "#63b8e0");
  disc(ctx, x + 66, baseY - 161, 4.4, "#63b8e0");
  disc(ctx, x + 42.4, baseY - 163, 1.8, "#ffffff");
  disc(ctx, x + 64.4, baseY - 163, 1.8, "#ffffff");
  // Headlamp (a difference: its colour).
  const lamp = twin ? "#ff8ab0" : "#ffe9a3";
  glow(ctx, x + 82, baseY - 82, 36, lamp, 0.85);
  disc(ctx, x + 80, baseY - 82, 11, "#8a94a8");
  disc(ctx, x + 82, baseY - 82, 7.6, lamp);
  disc(ctx, x + 79.6, baseY - 85, 2.6, "#ffffff");
  // Robotic arm with a sample jar.
  ctx.strokeStyle = "#aab4c8";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x + 66, baseY - 66);
  ctx.quadraticCurveTo(x + 104, baseY - 52, x + 108, baseY - 22);
  ctx.stroke();
  fillRoundRect(ctx, x + 96, baseY - 26, 24, 28, 7, "rgba(190,225,255,0.55)");
  disc(ctx, x + 108, baseY - 8, 7, "#9aa4b8");
  disc(ctx, x + 102, baseY - 14, 4.6, "#7a8498");
  ctx.strokeStyle = "#c8cede";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x + 96, baseY - 26, 24, 28, 7); ctx.stroke();
  // Antenna with a blinking beacon.
  strokeLine(ctx, x - 66, baseY - 96, x - 82, baseY - 146, "#8a94a8", 4.4);
  glow(ctx, x - 83, baseY - 150, 20, "#e02e4e", 0.8);
  disc(ctx, x - 83, baseY - 150, 6, "#e02e4e");
  disc(ctx, x - 85, baseY - 152.4, 2.2, "#ffffff");
}

function paintCrystals(ctx, x, baseY, colour) {
  ellipse(ctx, x, baseY + 4, 44, 8, "rgba(70,80,104,0.5)");
  const shard = (sx, h, w, lean) => {
    polygon(ctx, [[x + sx - w, baseY], [x + sx + lean, baseY - h], [x + sx + w, baseY]], colour);
    polygon(ctx, [[x + sx, baseY], [x + sx + lean, baseY - h], [x + sx + w, baseY]],
      "rgba(255,255,255,0.4)");
  };
  shard(-24, 44, 13, -8);
  shard(0, 66, 16, 4);
  shard(26, 38, 12, 10);
  shard(12, 26, 9, 6);
  glow(ctx, x, baseY - 34, 52, colour, 0.4);
  sparkle(ctx, x + 6, baseY - 72, 8, "#ffffff");
  sparkle(ctx, x - 28, baseY - 50, 6, "#ffffff");
}

function paintAlienPlant(ctx, x, baseY, colour) {
  ellipse(ctx, x, baseY + 4, 40, 8, "rgba(70,80,104,0.5)");
  ctx.strokeStyle = colour;
  ctx.lineCap = "round";
  const tentacles = [[-26, -52, -44], [-10, -74, -20], [8, -84, 12], [24, -62, 40], [34, -38, 52]];
  for (const [tx, ty, bend] of tentacles) {
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + tx * 0.4, baseY + ty * 0.6, x + tx + bend * 0.3, baseY + ty);
    ctx.stroke();
    disc(ctx, x + tx + bend * 0.3, baseY + ty - 4, 9, colour);
    disc(ctx, x + tx + bend * 0.3 - 3, baseY + ty - 7, 3.4, "rgba(255,255,255,0.7)");
  }
  // One eye-stalk in the middle, watching.
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x, baseY - 6);
  ctx.quadraticCurveTo(x - 4, baseY - 52, x + 2, baseY - 88);
  ctx.stroke();
  disc(ctx, x + 3, baseY - 96, 13, "#ffffff");
  disc(ctx, x + 5, baseY - 96, 6.4, "#2b2140");
  disc(ctx, x + 7.4, baseY - 98.6, 2.4, "#ffffff");
  ellipse(ctx, x, baseY - 4, 22, 12, colour);
  for (const [sx, sy] of [[-14, -10], [10, -14], [0, -4]]) {
    disc(ctx, x + sx, baseY + sy, 3.6, "rgba(255,255,255,0.65)");
  }
}

function paintSpaceCat(ctx, x, baseY) {
  ellipse(ctx, x, baseY + 5, 36, 7, "rgba(70,80,104,0.55)");
  // Tiny suit body.
  fillRoundRect(ctx, x - 19, baseY - 44, 38, 40, 14, "#f4f8ff");
  fillRoundRect(ctx, x - 12, baseY - 36, 24, 20, 7, "#d8dee8");
  disc(ctx, x - 5, baseY - 29, 3.6, "#e8544e");
  disc(ctx, x + 5, baseY - 29, 3.6, "#57c86e");
  fillRoundRect(ctx, x - 24, baseY - 14, 15, 14, 6, "#e8eefc");
  fillRoundRect(ctx, x + 10, baseY - 14, 15, 14, 6, "#e8eefc");
  ellipse(ctx, x - 18, baseY + 1, 11, 5.4, "#8a94a8");
  ellipse(ctx, x + 18, baseY + 1, 11, 5.4, "#8a94a8");
  // Tail in a tube.
  ctx.strokeStyle = "#e8eefc";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 18, baseY - 16);
  ctx.quadraticCurveTo(x - 42, baseY - 22, x - 40, baseY - 48);
  ctx.stroke();
  disc(ctx, x - 40, baseY - 52, 7, "#e89a4e");
  // Helmet bubble with the cat inside.
  disc(ctx, x, baseY - 66, 27, "rgba(190,225,255,0.35)");
  disc(ctx, x, baseY - 64, 18, "#e89a4e");
  polygon(ctx, [[x - 15, baseY - 76], [x - 6, baseY - 78], [x - 14, baseY - 90]], "#e89a4e");
  polygon(ctx, [[x + 15, baseY - 76], [x + 6, baseY - 78], [x + 14, baseY - 90]], "#e89a4e");
  polygon(ctx, [[x - 12.4, baseY - 78], [x - 8.4, baseY - 79], [x - 12, baseY - 86]], "#ffb8c9");
  polygon(ctx, [[x + 12.4, baseY - 78], [x + 8.4, baseY - 79], [x + 12, baseY - 86]], "#ffb8c9");
  disc(ctx, x - 7, baseY - 66, 3, "#241a42");
  disc(ctx, x + 7, baseY - 66, 3, "#241a42");
  disc(ctx, x - 5.9, baseY - 67.2, 1.2, "#ffffff");
  disc(ctx, x + 8.1, baseY - 67.2, 1.2, "#ffffff");
  disc(ctx, x, baseY - 59, 2.8, "#ff8ab0");
  ctx.strokeStyle = "rgba(120,60,40,0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x - 3.4, baseY - 56, 3.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 3.4, baseY - 56, 3.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.strokeStyle = "#f4f8ff";
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, baseY - 66, 27, 0, Math.PI * 2); ctx.stroke();
  ellipse(ctx, x - 12, baseY - 80, 11, 5.4, "rgba(255,255,255,0.8)", -0.6);
}
