// paint-bakery.js — Level 11: "The Little Bakery".
// A warm interior at dawn: arched window, shelves of jars, a cake
// stand, a glowing oven and a cat asleep on the counter. Twin B
// changes ten details (the window moon, a lamp shade, the chalkboard
// drawing, a jam jar, the cake icing, a cupcake cherry, the oven
// flames, the cat's bow, the baker's neckerchief and one bunting
// flag). (The baker's hat ribbon, not her neckerchief.)

import {
  seededRandom, glow, disc, ellipse, polygon, strokeLine,
  fillRoundRect, sparkle, crescentMoon, bunting, finishPainting,
  starShape,
} from "./paint-kit.js";

export function paintBakery(ctx, variant) {
  const rand = seededRandom(5554443);
  const twin = variant === "B";

  paintRoom(ctx, rand);
  paintWindow(ctx, twin);
  paintLamps(ctx, twin);
  paintChalkboard(ctx, twin);
  paintShelves(ctx, twin);
  paintOven(ctx, rand, twin);
  paintBaker(ctx, twin);
  paintCounter(ctx, twin);
  paintCat(ctx, twin);
  paintBuntingRow(ctx, twin);
  paintSteamAndSparkle(ctx, rand);
  finishPainting(ctx, rand, "rgba(52,20,16,0.26)");
}

function paintRoom(ctx, rand) {
  // Plaster wall, warm as toast.
  const grad = ctx.createLinearGradient(0, 0, 0, 540);
  grad.addColorStop(0, "#f6ddba");
  grad.addColorStop(0.62, "#eec9a0");
  grad.addColorStop(1, "#d8a878");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 540);
  // Wainscot panelling.
  ctx.fillStyle = "#b87a52";
  ctx.fillRect(0, 428, 600, 112);
  ctx.fillStyle = "#a86a44";
  ctx.fillRect(0, 428, 600, 8);
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = "rgba(90,50,28,0.55)";
    ctx.lineWidth = 3;
    ctx.strokeRect(18 + i * 98, 446, 80, 76);
  }
  // Chequered floor peeking at the bottom.
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 12; c++) {
      ctx.fillStyle = (r + c) % 2 ? "#8c5a44" : "#f2e3c8";
      ctx.globalAlpha = 0.5;
      ctx.fillRect(c * 50, 516 + r * 12, 50, 12);
    }
  }
  ctx.globalAlpha = 1;
  // Framed pictures and a wall clock.
  for (const [x, y, w, h, colour] of [[238, 118, 52, 40, "#7ac88a"],
    [548, 96, 40, 52, "#ff8ab0"]]) {
    fillRoundRect(ctx, x - 4, y - 4, w + 8, h + 8, 5, "#6e4a2c");
    ctx.fillStyle = "#fff6e8";
    ctx.fillRect(x, y, w, h);
    disc(ctx, x + w / 2, y + h / 2 - 4, Math.min(w, h) * 0.3, colour);
    ellipse(ctx, x + w / 2, y + h - 8, w * 0.34, 6, "#c8a06e");
  }
  disc(ctx, 330, 132, 27, "#fff6e8");
  ctx.strokeStyle = "#6e4a2c";
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(330, 132, 27, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, 330 + Math.cos(a) * 21, 132 + Math.sin(a) * 21, 1.8, "#6e4a2c");
  }
  strokeLine(ctx, 330, 132, 330, 114, "#4a3220", 3.6);
  strokeLine(ctx, 330, 132, 343, 138, "#4a3220", 3);
  disc(ctx, 330, 132, 3.4, "#c8403c");
  // Hanging herb bundles.
  for (const x of [196, 404]) {
    strokeLine(ctx, x, 0, x, 44, "#8a5a34", 2.6);
    for (let i = -2; i <= 2; i++) {
      ellipse(ctx, x + i * 7, 62 + Math.abs(i) * 4, 7, 17,
        i % 2 ? "#2a8f52" : "#57a86e", i * 0.24);
    }
    fillRoundRect(ctx, x - 9, 40, 18, 7, 3, "#c8403c");
  }
  // Dust motes in the warm air (seeded).
  for (let i = 0; i < 40; i++) {
    ctx.globalAlpha = 0.14 + rand() * 0.3;
    disc(ctx, rand() * 600, rand() * 440, 1.4 + rand() * 1.8, "#fff3cf");
  }
  ctx.globalAlpha = 1;
}

function paintWindow(ctx, twin) {
  // Arched window onto the dawn street, left. Outside: a crescent
  // moon in A, a great star in B.
  const x = 44, y = 74, w = 132, h = 216;
  fillRoundRect(ctx, x - 8, y - 8, w + 16, h + 16, 18, "#6e4a2c");
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + 54);
  ctx.quadraticCurveTo(x, y, x + w / 2, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + 54);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, "#2c3a7d");
  sky.addColorStop(0.62, "#7a5ea8");
  sky.addColorStop(1, "#ffb36b");
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  if (twin) {
    glow(ctx, x + 42, y + 58, 46, "#ffe9a3", 0.8);
    starShape(ctx, x + 42, y + 58, 26, "#ffe9a3");
    starShape(ctx, x + 42, y + 58, 15, "#fff3cf");
  } else {
    crescentMoon(ctx, x + 42, y + 58, 21, "#ffeec2", false);
  }
  sparkle(ctx, x + 96, y + 44, 6, "#ffffff");
  sparkle(ctx, x + 108, y + 96, 4.6, "#ffe9c9");
  // Rooftops and a street lamp outside.
  ctx.fillStyle = "#3d2c5e";
  polygon(ctx, [[x, y + h], [x, y + 168], [x + 38, y + 142], [x + 76, y + 168],
    [x + 76, y + h]], "#3d2c5e");
  polygon(ctx, [[x + 70, y + h], [x + 70, y + 182], [x + 104, y + 160],
    [x + w, y + 182], [x + w, y + h]], "#322452");
  for (const [wx, wy] of [[x + 22, y + 182], [x + 50, y + 192], [x + 94, y + 196]]) {
    ctx.fillStyle = "#ffd98a";
    ctx.fillRect(wx, wy, 11, 14);
  }
  glow(ctx, x + 112, y + 150, 30, "#ffc95e", 0.7);
  disc(ctx, x + 112, y + 150, 6.4, "#ffe9a3");
  strokeLine(ctx, x + 112, y + 156, x + 112, y + h, "#241a42", 4);
  ctx.restore();
  // Mullions and sill with a plant.
  strokeLine(ctx, x + w / 2, y + 6, x + w / 2, y + h, "#6e4a2c", 6);
  strokeLine(ctx, x, y + 118, x + w, y + 118, "#6e4a2c", 6);
  fillRoundRect(ctx, x - 12, y + h + 6, w + 24, 12, 5, "#8a5a34");
  polygon(ctx, [[x + 88, y + h + 6], [x + 116, y + h + 6], [x + 110, y + h - 16],
    [x + 94, y + h - 16]], "#c8643c");
  for (let i = -2; i <= 2; i++) {
    ellipse(ctx, x + 102 + i * 8, y + h - 26 - (2 - Math.abs(i)) * 5, 8, 13,
      i % 2 ? "#2a8f52" : "#57a86e", i * 0.3);
  }
  // Gingham curtains.
  for (const s of [-1, 1]) {
    const cx = x + w / 2 + s * (w / 2 - 4);
    ctx.fillStyle = "#e86a7a";
    ctx.beginPath();
    ctx.moveTo(cx, y + 8);
    ctx.quadraticCurveTo(cx - s * 30, y + 70, cx - s * 12, y + 128);
    ctx.quadraticCurveTo(cx - s * 4, y + 70, cx, y + 8);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(Math.min(cx, cx - s * 26), y + 22 + i * 28, 26, 7);
    }
  }
}

function paintLamps(ctx, twin) {
  // Three enamel pendant lamps; the middle shade is a difference:
  // teal in A, rose in B.
  const shades = ["#e8544e", twin ? "#ff8ab0" : "#2a9d8f", "#f2a541"];
  [150, 300, 450].forEach((x, i) => {
    strokeLine(ctx, x, 0, x, 52, "#4a3220", 3.4);
    glow(ctx, x, 92, 74, "#ffc95e", 0.5);
    polygon(ctx, [[x - 40, 88], [x + 40, 88], [x + 15, 50], [x - 15, 50]],
      shades[i]);
    polygon(ctx, [[x - 40, 88], [x - 8, 88], [x - 4, 50], [x - 15, 50]],
      "rgba(255,255,255,0.30)");
    ellipse(ctx, x, 88, 40, 8, "#fff3cf");
    disc(ctx, x, 94, 10, "#ffe9a3");
    disc(ctx, x - 3, 90, 3.4, "#ffffff");
  });
}

function paintChalkboard(ctx, twin) {
  // The menu board; its chalk drawing is a difference: a croissant
  // in A, a cupcake in B.
  const x = 414, y = 96, w = 104, h = 118;
  fillRoundRect(ctx, x - 6, y - 6, w + 12, h + 12, 8, "#6e4a2c");
  fillRoundRect(ctx, x, y, w, h, 5, "#2c4638");
  ctx.strokeStyle = "rgba(255,246,232,0.75)";
  ctx.lineWidth = 2.4;
  ctx.strokeRect(x + 8, y + 8, w - 16, h - 16);
  // Chalk menu lines.
  ctx.fillStyle = "rgba(255,246,232,0.9)";
  ctx.font = "italic 600 17px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("today", x + w / 2, y + 30);
  for (let i = 0; i < 3; i++) {
    const ly = y + 42 + i * 14;
    ctx.fillStyle = "rgba(255,246,232,0.55)";
    fillRoundRect(ctx, x + 18, ly, 42 - i * 7, 5, 2.4, "rgba(255,246,232,0.55)");
    fillRoundRect(ctx, x + w - 32, ly, 14, 5, 2.4, "rgba(255,246,232,0.55)");
  }
  const cx = x + w / 2, cy = y + 94;
  ctx.strokeStyle = "#fff6e8";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  if (twin) {
    // Cupcake: wrapper, frosting swirl, cherry.
    polygon(ctx, [[cx - 17, cy - 2], [cx + 17, cy - 2], [cx + 12, cy + 20],
      [cx - 12, cy + 20]], "rgba(255,246,232,0.25)");
    ctx.strokeRect(cx - 17, cy - 2, 34, 4);
    for (const off of [-9, 0, 9]) {
      ctx.beginPath();
      ctx.moveTo(cx + off, cy + 2);
      ctx.lineTo(cx + off * 0.7, cy + 19);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy - 8, 17, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy - 16, 11, Math.PI, 0);
    ctx.stroke();
    disc(ctx, cx, cy - 32, 6, "#ff8ab0");
    ctx.beginPath();
    ctx.moveTo(cx, cy - 37);
    ctx.quadraticCurveTo(cx + 7, cy - 44, cx + 12, cy - 42);
    ctx.stroke();
  } else {
    // Croissant: fat middle, curled tips, score lines.
    ctx.beginPath();
    ctx.ellipse(cx, cy + 4, 26, 15, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx - 26, cy + 10, 11, 7.4, 0.6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 26, cy + 10, 11, 7.4, -0.6, 0, Math.PI * 2);
    ctx.stroke();
    for (const off of [-13, 0, 13]) {
      ctx.beginPath();
      ctx.moveTo(cx + off - 5, cy - 8);
      ctx.quadraticCurveTo(cx + off, cy + 4, cx + off + 5, cy + 15);
      ctx.stroke();
    }
    sparkle(ctx, cx + 30, cy - 18, 5, "#fff6e8");
  }
}

function paintShelves(ctx, twin) {
  // Wall shelves right of the chalkboard... actually below it:
  // jars, loaves and tins. One jam jar is a difference.
  const shelf = (y) => {
    fillRoundRect(ctx, 392, y, 196, 10, 4, "#8a5a34");
    polygon(ctx, [[404, y + 10], [420, y + 10], [404, y + 30]], "#6e4a2c");
    polygon(ctx, [[572, y + 10], [556, y + 10], [572, y + 30]], "#6e4a2c");
  };
  // Top shelf: jam jars in a row.
  const jams = ["#e83a4e", "#f28c3c", twin ? "#57c84e" : "#e83a4e", "#9a5fd0", "#ffc95e"];
  jams.forEach((colour, i) => {
    const x = 416 + i * 38, y = 282;
    fillRoundRect(ctx, x - 14, y - 36, 28, 36, 7, "rgba(230,245,250,0.75)");
    fillRoundRect(ctx, x - 11, y - 27, 22, 24, 5, colour);
    fillRoundRect(ctx, x - 15, y - 44, 30, 10, 4, "#c8a03c");
    disc(ctx, x - 5, y - 18, 3.4, "rgba(255,255,255,0.8)");
    fillRoundRect(ctx, x - 8, y - 16, 16, 10, 3, "#fff6e8");
  });
  shelf(282);
  // Bottom shelf: loaves, a flour sack and tins.
  for (let i = 0; i < 3; i++) {
    const x = 424 + i * 44, y = 348;
    ellipse(ctx, x, y - 13, 21, 14, "#d89a52");
    ellipse(ctx, x - 5, y - 19, 13, 8, "#eec088");
    ctx.strokeStyle = "#b87a3c";
    ctx.lineWidth = 2.6;
    for (const off of [-9, 0, 9]) {
      ctx.beginPath();
      ctx.moveTo(x + off - 4, y - 24);
      ctx.lineTo(x + off + 4, y - 15);
      ctx.stroke();
    }
  }
  // Flour sack.
  polygon(ctx, [[548, 348], [580, 348], [576, 312], [552, 312]], "#f2e3c8");
  fillRoundRect(ctx, 550, 304, 28, 11, 5, "#e8d4ae");
  disc(ctx, 564, 330, 8, "#d8b878");
  shelf(348);
}

function paintOven(ctx, rand, twin) {
  // The brick oven, right foreground. Its flames are a difference:
  // orange in A, blue in B.
  const x = 468, baseY = 512;
  ellipse(ctx, x + 52, baseY + 6, 84, 10, "rgba(90,44,24,0.4)");
  // Brick body.
  fillRoundRect(ctx, x, 372, 124, 140, 16, "#a85a44");
  ctx.strokeStyle = "rgba(90,44,32,0.55)";
  ctx.lineWidth = 2.4;
  for (let r = 0; r < 6; r++) {
    const y = 392 + r * 20;
    ctx.beginPath();
    ctx.moveTo(x + 4, y);
    ctx.lineTo(x + 120, y);
    ctx.stroke();
    for (let c = 0; c < 3; c++) {
      const bx = x + 24 + c * 38 + (r % 2) * 18;
      ctx.beginPath();
      ctx.moveTo(bx, y - 20);
      ctx.lineTo(bx, y);
      ctx.stroke();
    }
  }
  fillRoundRect(ctx, x - 6, 362, 136, 16, 7, "#8a5a34");
  // Chimney pipe.
  fillRoundRect(ctx, x + 88, 300, 26, 66, 8, "#6e5e58");
  fillRoundRect(ctx, x + 82, 292, 38, 14, 6, "#5e5049");
  // The arched mouth with fire inside.
  const mx = x + 62, my = 470;
  ctx.fillStyle = "#2c1a14";
  ctx.beginPath();
  ctx.moveTo(mx - 42, my + 42);
  ctx.lineTo(mx - 42, my - 16);
  ctx.quadraticCurveTo(mx, my - 58, mx + 42, my - 16);
  ctx.lineTo(mx + 42, my + 42);
  ctx.closePath(); ctx.fill();
  const flameCols = twin
    ? ["#2a6ed8", "#4ea8ff", "#9fd4ff", "#e8f6ff"]
    : ["#e85e2c", "#f28c3c", "#ffc95e", "#fff3cf"];
  glow(ctx, mx, my, 66, flameCols[1], 0.65);
  const flame = (fx, fy, w, h, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(fx - w, fy);
    ctx.quadraticCurveTo(fx - w * 0.7, fy - h * 0.55, fx, fy - h);
    ctx.quadraticCurveTo(fx + w * 0.8, fy - h * 0.5, fx + w, fy);
    ctx.quadraticCurveTo(fx, fy + h * 0.14, fx - w, fy);
    ctx.fill();
  };
  // Logs.
  ctx.strokeStyle = "#4a2c1c";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(mx - 30, my + 36); ctx.lineTo(mx + 24, my + 26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(mx + 30, my + 36); ctx.lineTo(mx - 22, my + 28); ctx.stroke();
  flame(mx, my + 32, 30, 66, flameCols[0]);
  flame(mx - 6, my + 32, 21, 50, flameCols[1]);
  flame(mx + 5, my + 32, 13, 36, flameCols[2]);
  flame(mx, my + 32, 7, 22, flameCols[3]);
  // Loaves baking on the hearth shelf.
  for (const lx of [x + 18, x + 104]) {
    ellipse(ctx, lx, 500, 17, 11, "#e0a45e");
    ellipse(ctx, lx - 4, 494, 10, 6.4, "#f2c888");
  }
  // Firewood stack beside the oven.
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 3 - (row === 2 ? 1 : 0); i++) {
      const lx = 428 + i * 17 + row * 7, ly = 500 - row * 14;
      disc(ctx, lx, ly, 8.4, "#8a5a34");
      disc(ctx, lx, ly, 5.2, "#c8a06e");
      disc(ctx, lx, ly, 2.2, "#8a5a34");
    }
  }
  // A peel (long paddle) leaning on the oven.
  strokeLine(ctx, 452, 512, 486, 404, "#a8743c", 6);
  ellipse(ctx, 490, 392, 17, 22, "#c89868", 0.3);
  ellipse(ctx, 488, 390, 12, 16, "#dcb088", 0.3);
}

function paintCounter(ctx, twin) {
  // The counter with its glass case, cake stand and till.
  const topY = 452;
  ellipse(ctx, 232, 530, 240, 12, "rgba(90,44,24,0.35)");
  // Counter body with panelled front.
  fillRoundRect(ctx, 36, topY, 392, 76, 10, "#7a4a34");
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = "rgba(60,32,18,0.6)";
    ctx.lineWidth = 3;
    ctx.strokeRect(54 + i * 94, topY + 16, 78, 46);
  }
  fillRoundRect(ctx, 28, topY - 12, 408, 16, 7, "#a8743c");
  fillRoundRect(ctx, 28, topY - 12, 408, 6, 3, "#c89868");
  // Glass display case with cupcakes; one cherry is a difference.
  const caseX = 52, caseY = topY - 84;
  fillRoundRect(ctx, caseX, caseY + 58, 196, 14, 5, "#6e4a2c");
  const cupcake = (x, y, icing, cherry) => {
    polygon(ctx, [[x - 15, y], [x + 15, y], [x + 11, y + 20], [x - 11, y + 20]],
      "#e86a7a");
    ctx.strokeStyle = "rgba(120,40,60,0.5)";
    ctx.lineWidth = 2;
    for (const off of [-8, 0, 8]) {
      ctx.beginPath();
      ctx.moveTo(x + off, y + 2);
      ctx.lineTo(x + off * 0.72, y + 19);
      ctx.stroke();
    }
    disc(ctx, x - 9, y - 4, 9, icing);
    disc(ctx, x + 9, y - 4, 9, icing);
    disc(ctx, x, y - 12, 10.4, icing);
    disc(ctx, x, y - 20, 6.4, icing);
    if (cherry) {
      disc(ctx, x, y - 27, 5.4, "#c8283c");
      disc(ctx, x - 1.8, y - 29, 1.8, "#ffffff");
      ctx.strokeStyle = "#5e4030";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x, y - 31);
      ctx.quadraticCurveTo(x + 6, y - 38, x + 10, y - 36);
      ctx.stroke();
    }
  };
  const icings = ["#ff8ab0", "#fff3e0", "#9a5fd0", "#7ae0c8"];
  icings.forEach((icing, i) => {
    cupcake(caseX + 30 + i * 46, caseY + 38, icing, !(i === 1 && twin));
  });
  // Croissants on the lower shelf of the case.
  for (let i = 0; i < 3; i++) {
    const x = caseX + 36 + i * 58, y = caseY + 66;
    ellipse(ctx, x, y, 19, 10, "#e0a45e");
    ellipse(ctx, x - 18, y + 3, 8, 5.4, "#d89a52", 0.5);
    ellipse(ctx, x + 18, y + 3, 8, 5.4, "#d89a52", -0.5);
    ctx.strokeStyle = "#b87a3c";
    ctx.lineWidth = 2.2;
    for (const off of [-8, 0, 8]) {
      ctx.beginPath();
      ctx.moveTo(x + off - 3, y - 8);
      ctx.quadraticCurveTo(x + off, y, x + off + 3, y + 8);
      ctx.stroke();
    }
  }
  // Glass dome over the case.
  ctx.fillStyle = "rgba(200,235,250,0.16)";
  ctx.beginPath();
  ctx.moveTo(caseX - 4, caseY + 60);
  ctx.lineTo(caseX - 4, caseY + 16);
  ctx.quadraticCurveTo(caseX - 4, caseY - 8, caseX + 30, caseY - 8);
  ctx.lineTo(caseX + 166, caseY - 8);
  ctx.quadraticCurveTo(caseX + 200, caseY - 8, caseX + 200, caseY + 16);
  ctx.lineTo(caseX + 200, caseY + 60);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(160,210,235,0.65)";
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(caseX + 26, caseY + 48);
  ctx.lineTo(caseX + 52, caseY + 2);
  ctx.stroke();

  // The great cake on its stand; the icing is a difference: pink
  // in A, teal in B.
  const cakeX = 318, cakeBase = topY - 12;
  ellipse(ctx, cakeX, cakeBase + 2, 58, 8, "rgba(90,44,24,0.35)");
  fillRoundRect(ctx, cakeX - 6, cakeBase - 26, 12, 26, 5, "#c8a03c");
  ellipse(ctx, cakeX, cakeBase - 2, 26, 6.4, "#c8a03c");
  ellipse(ctx, cakeX, cakeBase - 28, 62, 10, "#e8eefc");
  ellipse(ctx, cakeX, cakeBase - 30, 62, 10, "#ffffff");
  const icing = twin ? "#2a9d8f" : "#ff8ab0";
  const icingDark = twin ? "#1f7d6e" : "#e86a9e";
  // Three tiers with dripping icing.
  const tiers = [[52, 34], [40, 30], [28, 26]];
  let ty = cakeBase - 32;
  tiers.forEach(([halfW, h], ti) => {
    ctx.fillStyle = ti % 2 ? "#fff3e0" : "#f6ddba";
    fillRoundRect(ctx, cakeX - halfW, ty - h, halfW * 2, h, 7,
      ti % 2 ? "#fff3e0" : "#f6ddba");
    ctx.fillStyle = icing;
    ctx.beginPath();
    ctx.moveTo(cakeX - halfW, ty - h + 12);
    for (let d = 0; d <= 6; d++) {
      const dx = cakeX - halfW + (d * halfW * 2) / 6;
      ctx.quadraticCurveTo(dx - halfW / 6, ty - h + 22, dx, ty - h + 12);
    }
    ctx.lineTo(cakeX + halfW, ty - h);
    ctx.lineTo(cakeX - halfW, ty - h);
    ctx.closePath(); ctx.fill();
    ellipse(ctx, cakeX, ty - h, halfW, 8, icing);
    // Berries around each tier.
    for (let b = 0; b < 5; b++) {
      const bx = cakeX - halfW + 10 + b * ((halfW * 2 - 20) / 4);
      disc(ctx, bx, ty - h - 3, 4.4, b % 2 ? "#c8283c" : "#3d4a9e");
      disc(ctx, bx - 1.4, ty - h - 4.6, 1.4, "#ffffff");
    }
    ty -= h;
  });
  // Cherry and sparkle on top.
  disc(ctx, cakeX, ty - 8, 8, "#c8283c");
  disc(ctx, cakeX - 2.6, ty - 11, 2.6, "#ffffff");
  ctx.strokeStyle = "#5e4030";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cakeX, ty - 14);
  ctx.quadraticCurveTo(cakeX + 9, ty - 24, cakeX + 15, ty - 21);
  ctx.stroke();
  glow(ctx, cakeX, ty - 40, 60, icing, 0.35);
}

function paintBaker(ctx, twin) {
  // The baker behind the counter, left of the cake. Her hat ribbon
  // is a difference: crimson in A, teal in B.
  const x = 150, baseY = 452;
  // Apron and dress (waist up behind the counter).
  polygon(ctx, [[x - 30, baseY], [x + 30, baseY], [x + 22, baseY - 74],
    [x - 22, baseY - 74]], "#e86a7a");
  polygon(ctx, [[x - 22, baseY], [x + 22, baseY], [x + 16, baseY - 66],
    [x - 16, baseY - 66]], "#fff6e8");
  fillRoundRect(ctx, x - 16, baseY - 40, 32, 26, 6, "#f2e3c8");
  disc(ctx, x, baseY - 28, 4.4, "#ff8ab0");
  // Arms: one waving, one holding a tray of rolls.
  ctx.strokeStyle = "#e86a7a";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 20, baseY - 66);
  ctx.quadraticCurveTo(x - 44, baseY - 88, x - 40, baseY - 118);
  ctx.stroke();
  disc(ctx, x - 40, baseY - 122, 7.4, "#f2c49b");
  ctx.beginPath();
  ctx.moveTo(x + 20, baseY - 66);
  ctx.quadraticCurveTo(x + 44, baseY - 58, x + 56, baseY - 44);
  ctx.stroke();
  disc(ctx, x + 58, baseY - 42, 7, "#f2c49b");
  ellipse(ctx, x + 66, baseY - 50, 30, 7, "#c8ccd8");
  for (const [rx, ry] of [[x + 50, baseY - 58], [x + 68, baseY - 62],
    [x + 82, baseY - 57]]) {
    ellipse(ctx, rx, ry, 11, 8, "#e0a45e");
    ellipse(ctx, rx - 3, ry - 4, 6.4, 4, "#f2c888");
  }
  // Head with a bun and a tall baker's hat.
  disc(ctx, x, baseY - 92, 21, "#f2c49b");
  disc(ctx, x - 19, baseY - 84, 8, "#8a5a34");
  ctx.fillStyle = "#8a5a34";
  ctx.beginPath(); ctx.arc(x, baseY - 98, 21, Math.PI * 1.05, Math.PI * 1.95);
  ctx.closePath(); ctx.fill();
  fillRoundRect(ctx, x - 19, baseY - 124, 38, 17, 7, "#ffffff");
  const ribbon = twin ? "#2a9d8f" : "#c8283c";
  ctx.fillStyle = ribbon;
  ctx.fillRect(x - 19, baseY - 117, 38, 7);
  polygon(ctx, [[x + 19, baseY - 114], [x + 32, baseY - 104],
    [x + 20, baseY - 102]], ribbon);
  disc(ctx, x - 13, baseY - 128, 13, "#ffffff");
  disc(ctx, x + 13, baseY - 128, 13, "#ffffff");
  disc(ctx, x, baseY - 138, 16, "#ffffff");
  ellipse(ctx, x - 6, baseY - 142, 9, 6, "#f2f6fc");
  // Face.
  disc(ctx, x - 7, baseY - 92, 2.6, "#2b2140");
  disc(ctx, x + 7, baseY - 92, 2.6, "#2b2140");
  disc(ctx, x - 6, baseY - 93.4, 1, "#ffffff");
  disc(ctx, x + 8, baseY - 93.4, 1, "#ffffff");
  ctx.strokeStyle = "rgba(120,60,50,0.9)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x, baseY - 85, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  disc(ctx, x - 13, baseY - 85, 4.4, "rgba(255,140,140,0.65)");
  disc(ctx, x + 13, baseY - 85, 4.4, "rgba(255,140,140,0.65)");
  // The neckerchief.
  const scarf = "#c8283c";
  polygon(ctx, [[x - 15, baseY - 74], [x + 15, baseY - 74], [x, baseY - 52]],
    scarf);
  disc(ctx, x, baseY - 70, 5.4, scarf);
  disc(ctx, x - 1.8, baseY - 72, 1.8, "rgba(255,255,255,0.7)");
}

function paintCat(ctx, twin) {
  // The bakery cat asleep on the counter by the till; its bow is a
  // difference: gold in A, pink in B.
  const x = 404, y = 428;
  ellipse(ctx, x, y + 14, 44, 7, "rgba(90,44,24,0.35)");
  // Curled body.
  ellipse(ctx, x, y, 38, 19, "#e8a45e");
  ellipse(ctx, x - 6, y + 6, 30, 13, "#f2c888");
  // Ginger stripes.
  ctx.strokeStyle = "#c87a34";
  ctx.lineWidth = 4.4;
  ctx.lineCap = "round";
  for (const off of [-18, -4, 10]) {
    ctx.beginPath();
    ctx.moveTo(x + off, y - 16);
    ctx.quadraticCurveTo(x + off + 4, y - 4, x + off + 2, y + 8);
    ctx.stroke();
  }
  // Tail wrapped around.
  ctx.strokeStyle = "#e8a45e";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x + 34, y + 6);
  ctx.quadraticCurveTo(x + 16, y + 20, x - 14, y + 16);
  ctx.stroke();
  ctx.strokeStyle = "#c87a34";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 26, y + 13);
  ctx.lineTo(x + 22, y + 19);
  ctx.stroke();
  // Head resting on paws, eyes shut.
  disc(ctx, x - 30, y - 8, 17, "#e8a45e");
  polygon(ctx, [[x - 44, y - 18], [x - 42, y - 34], [x - 30, y - 24]], "#e8a45e");
  polygon(ctx, [[x - 42, y - 21], [x - 41, y - 30], [x - 34, y - 24]], "#f2a8a0");
  polygon(ctx, [[x - 24, y - 23], [x - 16, y - 36], [x - 12, y - 20]], "#e8a45e");
  polygon(ctx, [[x - 21, y - 24], [x - 17, y - 32], [x - 15, y - 22]], "#f2a8a0");
  ellipse(ctx, x - 34, y + 2, 10, 7, "#f6e3c8");
  ctx.strokeStyle = "#8a5a34";
  ctx.lineWidth = 2.6;
  for (const ex of [x - 38, x - 24]) {
    ctx.beginPath();
    ctx.arc(ex, y - 10, 4.4, 0.12 * Math.PI, 0.88 * Math.PI);
    ctx.stroke();
  }
  polygon(ctx, [[x - 34, y - 4], [x - 28, y - 4], [x - 31, y]], "#e86a7a");
  ellipse(ctx, x - 38, y + 12, 11, 5.4, "#f2c888");
  ellipse(ctx, x - 18, y + 13, 11, 5.4, "#f2c888");
  // The bow at its ear.
  const bow = twin ? "#ff5ea8" : "#ffc95e";
  polygon(ctx, [[x - 14, y - 26], [x - 30, y - 34], [x - 28, y - 18]], bow);
  polygon(ctx, [[x - 12, y - 26], [x + 2, y - 36], [x + 4, y - 20]], bow);
  disc(ctx, x - 13, y - 26, 4.6, bow);
  glow(ctx, x - 13, y - 26, 16, bow, 0.45);
  // Sleepy Zzz.
  ctx.fillStyle = "rgba(122,90,168,0.85)";
  ctx.font = "bold 17px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("z", x - 52, y - 34);
  ctx.font = "bold 23px Georgia, serif";
  ctx.fillText("z", x - 62, y - 52);
}

function paintBuntingRow(ctx, twin) {
  // Bunting across the room under the lamps; one flag is a
  // difference.
  bunting(ctx, 196, 168, 404, 168, 22, 9,
    ["#e8544e", "#ffc95e", "#2a9d8f", "#63b8e0", "#ff8ab0"],
    twin ? { 4: "#ff5ea8" } : null);
}

function paintSteamAndSparkle(ctx, rand) {
  // Curls of steam from the fresh loaves (seeded positions).
  ctx.strokeStyle = "rgba(255,250,240,0.75)";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  for (const [x, y] of [[486, 478], [572, 478]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - 8, y - 16, x + 8, y - 26, x, y - 44);
    ctx.stroke();
  }
  for (let i = 0; i < 10; i++) {
    ctx.globalAlpha = 0.3 + rand() * 0.5;
    sparkle(ctx, rand() * 600, 60 + rand() * 360, 3.4 + rand() * 3.4,
      "#ffe9c9");
  }
  ctx.globalAlpha = 1;
}
