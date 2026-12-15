// paint-train.js — Level 5: "The Midnight Express".
// A little night station under an iron canopy: a steam locomotive
// sighing at the platform, one lit carriage, waiting passengers, a
// bench cat and a clock creeping toward midnight. Twin B changes ten
// details (the clock hands, the signal, the driver, the boiler
// emblem, a carriage window, a suitcase, the bench cat, a lamp
// globe, the carriage stripe and a child's balloon).

import {
  seededRandom, verticalSky, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, starField, sparkle, cloud, crescentMoon, windowPane,
  sittingCat, finishPainting, personFigure, lampPost, starShape,
} from "./paint-kit.js";

export function paintTrain(ctx, variant) {
  const rand = seededRandom(987654);
  const twin = variant === "B";

  paintNightBeyond(ctx, rand);
  paintSignalGantry(ctx, twin);
  paintTrainBody(ctx, twin, rand);
  paintSteam(ctx, rand);
  paintPlatform(ctx, rand);
  paintWaitingPassengers(ctx, twin);
  paintBenchAndLuggage(ctx, twin);
  paintCanopy(ctx, twin, rand);
  finishPainting(ctx, rand, "rgba(4,4,26,0.36)");
}

function paintNightBeyond(ctx, rand) {
  verticalSky(ctx, [
    [0, "#0d1238"], [0.4, "#1a2050"], [0.75, "#2c2a5e"], [1, "#3d3268"],
  ], 600, 452);
  starField(ctx, rand, 150, 230, "#ffffff", 1.6);
  crescentMoon(ctx, 86, 128, 23, "#ffeec2", false);
  sparkle(ctx, 210, 96, 6, "#ffe9c9");
  sparkle(ctx, 470, 84, 5.4, "#d8e8ff");
  // Mountains and a sleeping town beyond the tracks.
  polygon(ctx, [[0, 300], [0, 238], [90, 196], [180, 240], [262, 210], [340, 252], [430, 216], [520, 248], [600, 224], [600, 300]], "#1c1c48");
  polygon(ctx, [[0, 318], [0, 272], [120, 248], [260, 278], [400, 254], [600, 282], [600, 318]], "#232058");
  for (let i = 0; i < 40; i++) {
    const x = rand() * 600, y = 262 + rand() * 40;
    ctx.globalAlpha = 0.4 + rand() * 0.6;
    disc(ctx, x, y, 1.7, "#ffd98a");
  }
  ctx.globalAlpha = 1;
  cloud(ctx, 330, 128, 0.8, "#2c2c62", 0.8);
  cloud(ctx, 520, 158, 0.66, "#34306a", 0.75);
  cloud(ctx, 160, 172, 0.58, "#2a2a5c", 0.7);
}

function paintSignalGantry(ctx, twin) {
  // Semaphore signal on a lattice post, rising behind the carriage
  // roof where both twins can see its lamp.
  const x = 470;
  strokeLine(ctx, x, 300, x, 168, "#14102e", 6);
  strokeLine(ctx, x - 12, 300, x, 240, "#14102e", 3.4);
  strokeLine(ctx, x + 12, 300, x, 240, "#14102e", 3.4);
  for (let y = 196; y < 296; y += 22) {
    strokeLine(ctx, x - 7, y, x + 7, y + 12, "#1e1844", 2.4);
  }
  // The signal lamp (a difference: red in A, green in B).
  const lamp = twin ? "#3fe08a" : "#ff5e4e";
  fillRoundRect(ctx, x - 13, 182, 26, 38, 6, "#14102e");
  glow(ctx, x, 198, 30, lamp, 0.75);
  disc(ctx, x, 198, 8.6, lamp);
  disc(ctx, x - 2.6, 195, 2.6, "#ffffff");
  disc(ctx, x, 212, 4.6, "rgba(255,240,210,0.25)");
  // Semaphore arm, raised.
  ctx.save();
  ctx.translate(x, 172);
  ctx.rotate(twin ? -0.12 : -0.72);
  fillRoundRect(ctx, -4, -6, 52, 12, 4, "#f2e8d8");
  ctx.fillStyle = "#e8544e";
  ctx.fillRect(34, -6, 14, 12);
  disc(ctx, 10, 0, 4, "#e8544e");
  ctx.restore();
  disc(ctx, x, 172, 5, "#c8a03c");
}

function paintTrainBody(ctx, twin, rand) {
  const railY = 438;
  // Track bed and rails under the train.
  ctx.fillStyle = "#1a143c";
  ctx.fillRect(0, railY - 6, 600, 22);
  for (let x = 6; x < 600; x += 30) {
    ctx.fillStyle = "#2c2150";
    ctx.fillRect(x, railY + 2, 18, 7);
  }
  strokeLine(ctx, 0, railY, 600, railY, "#9aa8c8", 3.4);
  strokeLine(ctx, 0, railY + 9, 600, railY + 9, "#6e7ca4", 2.6);

  paintCarriage(ctx, twin);
  paintLocomotive(ctx, twin, railY);
  // Coupling and a wisp of steam between cab and carriage.
  strokeLine(ctx, 284, 392, 304, 392, "#14102e", 5);
  cloud(ctx, 294, 420, 0.42, "#d8e2f6", 0.5);
  void rand;
}

function paintCarriage(ctx, twin) {
  const x = 304, w = 282, top = 282, bottom = 398;
  // Body in deep green with a cream window band.
  const body = ctx.createLinearGradient(0, top, 0, bottom);
  body.addColorStop(0, "#1f6e5a");
  body.addColorStop(0.55, "#175c4a");
  body.addColorStop(1, "#0f4234");
  fillRoundRect(ctx, x, top, w, bottom - top, 10, body);
  ctx.fillStyle = "#f2e3c0";
  ctx.fillRect(x + 4, top + 16, w - 8, 58);
  // Arched roof.
  ctx.fillStyle = "#2c2c52";
  ctx.beginPath();
  ctx.moveTo(x - 6, top + 8);
  ctx.quadraticCurveTo(x + w / 2, top - 34, x + w + 6, top + 8);
  ctx.lineTo(x + w + 6, top + 16);
  ctx.lineTo(x - 6, top + 16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.beginPath();
  ctx.moveTo(x + 20, top + 2);
  ctx.quadraticCurveTo(x + w / 2, top - 26, x + w - 60, top - 2);
  ctx.lineTo(x + w - 60, top + 4);
  ctx.quadraticCurveTo(x + w / 2, top - 18, x + 20, top + 8);
  ctx.closePath();
  ctx.fill();
  // Lit windows with passengers. One window (a difference) is lit
  // with a reader in A and dark in B.
  const windows = [332, 390, 448, 506];
  windows.forEach((wx, i) => {
    const isDiff = i === 2;
    windowPane(ctx, wx, top + 24, 40, 44, !(isDiff && twin), "#3a2c20");
    if (isDiff && twin) return;
    // Passenger silhouettes: heads, hats, a newspaper.
    ctx.fillStyle = "#4a2c34";
    if (i === 0) {
      disc(ctx, wx + 20, top + 50, 9, "#4a2c34");
      ellipse(ctx, wx + 20, top + 68, 13, 8, "#4a2c34");
      ellipse(ctx, wx + 20, top + 42, 12, 3.4, "#2c1c30");
    } else if (i === 1) {
      disc(ctx, wx + 15, top + 52, 8, "#5e3a44");
      ellipse(ctx, wx + 15, top + 69, 11, 7.4, "#5e3a44");
      polygon(ctx, [[wx + 24, top + 46], [wx + 38, top + 50], [wx + 36, top + 66], [wx + 24, top + 62]], "#f6ecd9");
    } else if (i === 2) {
      disc(ctx, wx + 20, top + 48, 9.4, "#3a2c4e");
      ellipse(ctx, wx + 20, top + 67, 14, 8.4, "#3a2c4e");
      polygon(ctx, [[wx + 6, top + 56], [wx + 20, top + 52], [wx + 20, top + 68], [wx + 6, top + 66]], "#f2e8d8");
      polygon(ctx, [[wx + 34, top + 56], [wx + 20, top + 52], [wx + 20, top + 68], [wx + 34, top + 66]], "#e8dcc4");
    } else {
      disc(ctx, wx + 13, top + 54, 7.4, "#4a2c34");
      disc(ctx, wx + 28, top + 50, 8.4, "#5e3a44");
      ellipse(ctx, wx + 20, top + 69, 15, 7.6, "#4a2c34");
    }
  });
  // Door at the near end with a brass handle.
  fillRoundRect(ctx, x + w - 34, top + 84, 28, 30, 4, "#0f4234");
  disc(ctx, x + w - 12, top + 99, 3, "#c8a03c");
  // The waist stripe (a difference: gold in A, coral in B).
  ctx.fillStyle = twin ? "#ff8a7a" : "#e8c88a";
  ctx.fillRect(x + 4, 366, w - 8, 7);
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.fillRect(x + 4, 366, w - 8, 2.4);
  // Lettering and number.
  ctx.fillStyle = "#f2e3c0";
  ctx.font = "bold 15px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("MIDNIGHT · EXPRESS", x + w / 2 - 20, 392);
  // Bogies and wheels.
  for (const bx of [348, 532]) {
    fillRoundRect(ctx, bx - 34, 398, 68, 16, 5, "#14102e");
    for (const wx of [bx - 18, bx + 18]) {
      disc(ctx, wx, 424, 15, "#1e1844");
      disc(ctx, wx, 424, 9.4, "#3a3266");
      disc(ctx, wx, 424, 3.6, "#9aa8c8");
    }
  }
}

function paintLocomotive(ctx, twin, railY) {
  // Frames and running board.
  fillRoundRect(ctx, 38, 380, 248, 18, 5, "#241a42");
  ctx.fillStyle = "#c8403c";                       // buffer beam
  ctx.fillRect(34, 372, 12, 30);
  disc(ctx, 40, 380, 5.4, "#8a8aa8");
  disc(ctx, 40, 394, 5.4, "#8a8aa8");
  // Boiler: polished green barrel with brass bands.
  const boiler = ctx.createLinearGradient(0, 292, 0, 362);
  boiler.addColorStop(0, "#2a8a6a");
  boiler.addColorStop(0.45, "#1c6e54");
  boiler.addColorStop(1, "#0f4a38");
  fillRoundRect(ctx, 52, 294, 162, 68, 30, boiler);
  ctx.fillStyle = "rgba(255,255,255,0.20)";
  fillRoundRect(ctx, 62, 300, 140, 13, 6, "rgba(255,255,255,0.20)");
  for (const bx of [86, 124, 162, 196]) {
    ctx.fillStyle = "#c8a03c";
    ctx.fillRect(bx, 296, 5, 64);
  }
  // Smokebox door at the front, with a dart handle.
  ellipse(ctx, 56, 328, 15, 33, "#2c2c40");
  ellipse(ctx, 52, 328, 10, 26, "#3d3d56");
  strokeLine(ctx, 44, 328, 62, 328, "#c8a03c", 3.4);
  disc(ctx, 52, 328, 4.4, "#c8a03c");
  // Headlamp on the smokebox top.
  glow(ctx, 58, 282, 40, "#ffe9a3", 0.7);
  fillRoundRect(ctx, 48, 268, 20, 24, 4, "#241a42");
  disc(ctx, 58, 280, 7.4, "#ffe9a3");
  disc(ctx, 55.4, 277.4, 2.4, "#ffffff");
  const beam = ctx.createLinearGradient(48, 280, -60, 330);
  beam.addColorStop(0, "rgba(255,233,163,0.30)");
  beam.addColorStop(1, "rgba(255,233,163,0)");
  polygon(ctx, [[48, 272], [-40, 300], [-40, 366], [48, 290]], beam);
  // Chimney with a copper cap, steam dome and whistle.
  polygon(ctx, [[76, 296], [80, 250], [98, 250], [102, 296]], "#241a42");
  fillRoundRect(ctx, 72, 238, 34, 15, 6, "#b86a3c");
  ellipse(ctx, 89, 240, 15, 4.6, "#8a4f28");
  ellipse(ctx, 142, 294, 19, 15, "#c8a03c");
  ellipse(ctx, 142, 288, 13, 9, "#e8c88a");
  strokeLine(ctx, 176, 294, 176, 272, "#c8a03c", 5);
  disc(ctx, 176, 270, 4.6, "#e8c88a");
  strokeLine(ctx, 186, 294, 186, 278, "#96702a", 4);
  // The boiler emblem (a difference: a gold star in A, teal in B).
  disc(ctx, 140, 330, 17, "#0f4234");
  ctx.strokeStyle = "#e8c88a";
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(140, 330, 17, 0, Math.PI * 2); ctx.stroke();
  glow(ctx, 140, 330, 22, twin ? "#63e0c8" : "#ffc95e", 0.5);
  starShape(ctx, 140, 330, 11.5, twin ? "#63e0c8" : "#ffc95e");
  // Cab with a warm window. The driver (a difference) leans out in A.
  fillRoundRect(ctx, 210, 268, 76, 116, 8, "#175c4a");
  ctx.fillStyle = "#2c2c52";
  ctx.beginPath();
  ctx.moveTo(202, 276);
  ctx.quadraticCurveTo(248, 248, 294, 276);
  ctx.lineTo(294, 284);
  ctx.lineTo(202, 284);
  ctx.closePath();
  ctx.fill();
  windowPane(ctx, 226, 288, 42, 46, true, "#3a2c20");
  if (!twin) {
    disc(ctx, 247, 312, 10.4, "#4a2c34");
    ellipse(ctx, 247, 334, 15, 9.4, "#4a2c34");
    ctx.fillStyle = "#241a42";
    ctx.fillRect(236, 294, 22, 8);
    ellipse(ctx, 247, 302, 14, 3.6, "#241a42");
    disc(ctx, 243, 311, 1.8, "#ffd9b0");
  }
  ctx.fillStyle = "#f2e3c0";
  ctx.font = "bold 19px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("7", 248, 368);
  // Wheels: two big spoked drivers and a leading pony wheel.
  spokedWheel(ctx, 196, railY - 34, 36, "#c8403c");
  spokedWheel(ctx, 118, railY - 34, 36, "#c8403c");
  spokedWheel(ctx, 58, railY - 18, 19, "#8a3a44");
  // Coupling rod and piston cylinder.
  strokeLine(ctx, 118, railY - 34, 196, railY - 34, "#c8cce0", 5);
  disc(ctx, 118, railY - 34, 5, "#5e6e8c");
  disc(ctx, 196, railY - 34, 5, "#5e6e8c");
  fillRoundRect(ctx, 44, 382, 44, 20, 8, "#2c2c40");
  strokeLine(ctx, 88, 392, 118, railY - 34, "#9aa8c8", 4);
}

function spokedWheel(ctx, x, y, r, colour) {
  disc(ctx, x, y, r, "#1a143c");
  ctx.strokeStyle = colour;
  ctx.lineWidth = r * 0.16;
  ctx.beginPath(); ctx.arc(x, y, r * 0.86, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = r * 0.11;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    strokeLine(ctx, x, y, x + Math.cos(a) * r * 0.84, y + Math.sin(a) * r * 0.84, colour, r * 0.11);
  }
  disc(ctx, x, y, r * 0.2, "#c8a03c");
  disc(ctx, x, y, r * 0.1, "#5e4416");
}

function paintSteam(ctx, rand) {
  // Soft billows from the chimney, drifting left and thinning out.
  const puffs = [
    [89, 220, 0.72], [70, 198, 0.88], [46, 176, 1.02], [92, 172, 0.8],
    [126, 192, 0.66], [152, 166, 0.56], [36, 146, 0.82],
  ];
  for (const [x, y, s] of puffs) {
    cloud(ctx, x, y, s, "#d8e2f6", 0.34);
    cloud(ctx, x - 5, y - 7, s * 0.7, "#ffffff", 0.38);
  }
  // Cylinder steam curling round the wheels.
  cloud(ctx, 70, 428, 0.7, "#d8e2f6", 0.45);
  cloud(ctx, 150, 434, 0.55, "#d8e2f6", 0.4);
  cloud(ctx, 238, 430, 0.6, "#d8e2f6", 0.42);
  for (let i = 0; i < 16; i++) {
    ctx.globalAlpha = 0.2 + rand() * 0.4;
    disc(ctx, 20 + rand() * 200, 120 + rand() * 110, 1.6, "#ffffff");
  }
  ctx.globalAlpha = 1;
}

function paintPlatform(ctx, rand) {
  // Stone platform across the foreground.
  const grad = ctx.createLinearGradient(0, 452, 0, 540);
  grad.addColorStop(0, "#4a4270");
  grad.addColorStop(1, "#2a2450");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 452, 600, 88);
  ctx.fillStyle = "#f2e3c0";
  ctx.fillRect(0, 452, 600, 5);
  ctx.fillStyle = "rgba(20,14,46,0.6)";
  for (let x = 0; x < 600; x += 64) ctx.fillRect(x, 457, 3, 83);
  for (const y of [486, 514]) ctx.fillRect(0, y, 600, 3);
  // Puddles mirroring the lamps.
  for (const [x, y, w] of [[150, 520, 90], [392, 528, 120], [540, 514, 76]]) {
    ellipse(ctx, x, y, w / 2, 7, "rgba(140,180,240,0.28)");
    ellipse(ctx, x - w / 6, y - 1.6, w / 4, 3.4, "rgba(255,220,150,0.35)");
  }
  // Fallen leaves.
  for (let i = 0; i < 26; i++) {
    const x = rand() * 600, y = 462 + rand() * 70;
    ellipse(ctx, x, y, 4.6, 2.4, ["#e88a5e", "#d86a4e", "#f2b84e"][i % 3], rand() * 3);
  }
  // Lamp post at the platform's right end. Its globe is a difference:
  // warm amber in A, rose pink in B. (Drawn here; twin passed via
  // the module-level call below in paintWaitingPassengers order.)
}

function paintWaitingPassengers(ctx, twin) {
  // The right-hand lamp (globe colour is a difference).
  lampPost(ctx, 560, 506, 118, twin ? "#ff8ab0" : "#ffe9a3");
  lampPost(ctx, 30, 506, 118, "#ffe9a3");
  // A lady in plum, a gentleman in a top hat, and a child with a
  // balloon (a difference: red in A, blue in B).
  personFigure(ctx, 322, 506, 1.06, "#7a3b6e", { hat: "bobble", hatColour: "#e86a9e", scarf: "#f2d24e" });
  fillRoundRect(ctx, 336, 472, 17, 21, 4, "#b84a52");       // her handbag
  strokeLine(ctx, 340, 472, 336, 460, "#5e3a2c", 2.6);
  personFigure(ctx, 408, 508, 1.12, "#24506e", { hat: "top", hatColour: "#1d1838", scarf: "#e8544e" });
  fillRoundRect(ctx, 424, 478, 26, 19, 3, "#8a5a34");       // his case
  strokeLine(ctx, 432, 478, 432, 470, "#5e3a2c", 3);
  strokeLine(ctx, 442, 478, 442, 470, "#5e3a2c", 3);
  personFigure(ctx, 362, 504, 0.66, "#e88a3c", { hat: "cap", hatColour: "#2a9d8f", scarf: "#63b8e0" });
  const balloon = twin ? "#63b8e0" : "#ff5e4e";
  ctx.strokeStyle = "rgba(240,230,255,0.8)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(374, 472);
  ctx.quadraticCurveTo(390, 438, 380, 408);
  ctx.stroke();
  glow(ctx, 379, 388, 30, balloon, 0.45);
  ellipse(ctx, 379, 388, 17, 21, balloon);
  ellipse(ctx, 372, 379, 5.4, 8.4, "rgba(255,255,255,0.55)");
  polygon(ctx, [[375, 408], [383, 408], [379, 414]], balloon);
}

function paintBenchAndLuggage(ctx, twin) {
  // Bench with the station cat (a difference: present in A only).
  const bx = 150, by = 492;
  ellipse(ctx, bx + 52, by + 14, 66, 7, "rgba(0,0,0,0.35)");
  ctx.fillStyle = "#5e3a2c";
  for (const lx of [bx + 6, bx + 92]) ctx.fillRect(lx, by - 18, 7, 30);
  for (let i = 0; i < 3; i++) {
    fillRoundRect(ctx, bx, by - 52 + i * 13, 104, 8, 3.4, "#8a5a34");
  }
  fillRoundRect(ctx, bx - 4, by - 22, 112, 9, 3.6, "#a8743c");
  fillRoundRect(ctx, bx - 4, by - 13, 112, 7, 3, "#8a5a34");
  if (!twin) {
    sittingCat(ctx, bx + 62, by - 38, 0.92, "#1d1838", false);
    disc(ctx, bx + 58.6, by - 55, 1.8, "#7ae0c8");
    disc(ctx, bx + 65.4, by - 55, 1.8, "#7ae0c8");
  }
  // A forgotten newspaper and a paper cup on the bench.
  polygon(ctx, [[bx + 12, by - 24], [bx + 38, by - 27], [bx + 40, by - 16], [bx + 14, by - 14]], "#f2e8d8");
  strokeLine(ctx, bx + 17, by - 21, bx + 35, by - 23, "#9a8a7a", 1.6);
  // Stacked suitcases with travel stickers. The top case is a
  // difference: red in A, green in B.
  suitcase(ctx, 92, 506, 76, 30, "#7a4a2c", "#c8a03c");
  suitcase(ctx, 92, 476, 66, 28, twin ? "#2a8a6a" : "#c8403c", "#f2e3c0");
  suitcase(ctx, 98, 452, 44, 22, "#24506e", "#e8c88a");
  // Hatbox and an umbrella leaning nearby.
  ellipse(ctx, 486, 500, 24, 9, "#7a3b6e");
  fillRoundRect(ctx, 462, 478, 48, 24, 6, "#8a4a7e");
  fillRoundRect(ctx, 462, 478, 48, 8, 4, "#a85e96");
  strokeLine(ctx, 516, 506, 502, 448, "#2b2140", 4);
  // Furled umbrella: a slim teardrop with rib lines.
  ctx.fillStyle = "#2a9d8f";
  ctx.beginPath();
  ctx.moveTo(502, 446);
  ctx.quadraticCurveTo(514, 472, 510, 488);
  ctx.quadraticCurveTo(502, 480, 494, 488);
  ctx.quadraticCurveTo(490, 470, 502, 446);
  ctx.closePath();
  ctx.fill();
  strokeLine(ctx, 502, 450, 498, 484, "rgba(10,60,52,0.6)", 1.8);
  strokeLine(ctx, 502, 450, 506, 484, "rgba(10,60,52,0.6)", 1.8);
  // Milk churns waiting for the morning train.
  for (const cx of [262, 288]) {
    polygon(ctx, [[cx - 11, 506], [cx - 8, 472], [cx + 8, 472], [cx + 11, 506]], "#9aa8c8");
    ellipse(ctx, cx, 472, 8.6, 3.4, "#c8d2e8");
    fillRoundRect(ctx, cx - 6, 462, 12, 9, 3, "#7d8fb0");
  }
}

function suitcase(ctx, cx, baseY, w, h, colour, strap) {
  fillRoundRect(ctx, cx - w / 2, baseY - h, w, h, 6, colour);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fillRect(cx - w / 2, baseY - h, w, 5);
  ctx.fillStyle = strap;
  ctx.fillRect(cx - w / 4 - 3, baseY - h, 6, h);
  ctx.fillRect(cx + w / 4 - 3, baseY - h, 6, h);
  ctx.strokeStyle = "#3a2c20";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, baseY - h, 9, Math.PI, 0);
  ctx.stroke();
  disc(ctx, cx - w / 2 + 12, baseY - h / 2, 5, "#f2e8d8");
  disc(ctx, cx + w / 2 - 12, baseY - h / 2, 4, "#ffd98a");
}

function paintCanopy(ctx, twin, rand) {
  // Iron pillars with posters.
  for (const px of [18, 570]) {
    ctx.fillStyle = "#1e1844";
    ctx.fillRect(px, 58, 13, 398);
    ctx.fillStyle = "#2c2458";
    ctx.fillRect(px, 58, 4.4, 398);
    for (let y = 96; y < 440; y += 56) disc(ctx, px + 6.5, y, 2.6, "#c8a03c");
    // Travel poster on each pillar.
    const posterX = px === 18 ? 40 : 512;
    fillRoundRect(ctx, posterX, 168, 48, 66, 4, "#f2e8d8");
    if (px === 18) {
      disc(ctx, posterX + 24, 192, 12, "#f2a541");
      polygon(ctx, [[posterX + 4, 228], [posterX + 20, 206], [posterX + 34, 228]], "#2a6e8c");
      polygon(ctx, [[posterX + 22, 228], [posterX + 36, 210], [posterX + 46, 228]], "#1c5e7a");
    } else {
      crescentMoon(ctx, posterX + 24, 192, 11, "#c8a03c", false);
      polygon(ctx, [[posterX + 4, 228], [posterX + 24, 204], [posterX + 46, 228]], "#3d3268");
    }
    ctx.fillStyle = "#5e4a3a";
    ctx.fillRect(posterX + 7, 220, 34, 3.4);
    ctx.fillRect(posterX + 11, 226, 26, 3);
  }
  // Arched braces from pillars to roof.
  ctx.strokeStyle = "#1e1844";
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(24, 150); ctx.quadraticCurveTo(30, 84, 96, 62); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(576, 150); ctx.quadraticCurveTo(570, 84, 504, 62); ctx.stroke();
  // The canopy roof with a scalloped valance.
  const roof = ctx.createLinearGradient(0, 0, 0, 70);
  roof.addColorStop(0, "#241c52");
  roof.addColorStop(1, "#171238");
  ctx.fillStyle = roof;
  ctx.fillRect(0, 0, 600, 58);
  for (let x = 0; x < 600; x += 30) {
    ctx.beginPath();
    ctx.arc(x + 15, 58, 15, 0, Math.PI);
    ctx.fill();
  }
  ctx.fillStyle = "#c8a03c";
  ctx.fillRect(0, 52, 600, 3.4);
  for (let x = 15; x < 600; x += 30) disc(ctx, x, 66, 2.6, "#e8c88a");
  // Hanging lamps along the canopy edge.
  for (const lx of [128, 472]) {
    strokeLine(ctx, lx, 58, lx, 84, "#14102e", 3);
    glow(ctx, lx, 96, 34, "#ffc95e", 0.55);
    ellipse(ctx, lx, 96, 11, 13, "#ffe9a3");
    polygon(ctx, [[lx - 14, 88], [lx + 14, 88], [lx, 76]], "#241a42");
  }
  // Station name board.
  fillRoundRect(ctx, 176, 74, 248, 30, 8, "#1c2c5e");
  ctx.strokeStyle = "#e8c88a";
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(180, 78, 240, 22, 6); ctx.stroke();
  ctx.fillStyle = "#fff3e0";
  ctx.font = "bold 17px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("MIDNIGHT  EXPRESS", 300, 95);
  // The station clock, hanging below the board. Its hands are a
  // difference: five to twelve in A, five past in B.
  strokeLine(ctx, 300, 104, 300, 116, "#14102e", 4);
  glow(ctx, 300, 142, 40, "#ffe9a3", 0.4);
  disc(ctx, 300, 142, 27, "#241a42");
  disc(ctx, 300, 142, 23.4, "#fff6e0");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, 300 + Math.sin(a) * 19, 142 - Math.cos(a) * 19, i % 3 === 0 ? 2.4 : 1.4, "#5e4a3a");
  }
  const minuteAngle = twin ? (5 / 60) * Math.PI * 2 : (55 / 60) * Math.PI * 2;
  const hourAngle = ((11 + (twin ? 5 : 55) / 60) / 12) * Math.PI * 2;
  strokeLine(ctx, 300, 142, 300 + Math.sin(hourAngle) * 12, 142 - Math.cos(hourAngle) * 12, "#2b2140", 4);
  strokeLine(ctx, 300, 142, 300 + Math.sin(minuteAngle) * 18, 142 - Math.cos(minuteAngle) * 18, "#2b2140", 3);
  disc(ctx, 300, 142, 3.2, "#c8403c");
  // Dust motes in the lamplight.
  for (let i = 0; i < 22; i++) {
    ctx.globalAlpha = 0.15 + rand() * 0.4;
    disc(ctx, rand() * 600, 70 + rand() * 300, 1.5, "#ffe9c9");
  }
  ctx.globalAlpha = 1;
}
