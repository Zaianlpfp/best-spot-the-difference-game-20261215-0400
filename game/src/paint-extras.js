// paint-extras.js — the two extra differences painted over each of
// the original twelve scenes for the 24-scene edition, bringing
// every scene to twelve hidden differences. Each extra is drawn
// after the scene's own painting: a paper plane, a crab, a pigeon…
// Twin B removes or recolours it. Coordinates match scenes.js.

import {
  disc, ellipse, polygon, strokeLine, fillRoundRect, glow, sparkle,
  sittingCat, crescentMoon, starShape, hexWithAlpha,
} from "./paint-kit.js";

// A folded paper plane, nose pointing right and slightly up.
function paperPlane(ctx, x, y, s, colour = "#ffffff") {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.18);
  polygon(ctx, [[-26 * s, 8 * s], [28 * s, -10 * s], [2 * s, 6 * s]], colour);
  polygon(ctx, [[-26 * s, 8 * s], [2 * s, 6 * s], [-6 * s, 16 * s]],
    hexWithAlpha(colour.startsWith("#") ? colour : "#ffffff", 0.72));
  polygon(ctx, [[2 * s, 6 * s], [28 * s, -10 * s], [6 * s, 14 * s]],
    "rgba(160,170,210,0.85)");
  strokeLine(ctx, -26 * s, 8 * s, 28 * s, -10 * s, "rgba(90,90,140,0.5)", 1.4);
  ctx.restore();
  // Dashed flight trail curling behind it.
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 6]);
  ctx.beginPath();
  ctx.moveTo(x - 30 * s, y + 12 * s);
  ctx.quadraticCurveTo(x - 62 * s, y + 30 * s, x - 92 * s, y + 8 * s);
  ctx.stroke();
  ctx.restore();
}

// A shooting star with a tapering tail.
function shootingStar(ctx, x, y, colour = "#ffe9a3") {
  const grad = ctx.createLinearGradient(x, y, x - 84, y + 44);
  grad.addColorStop(0, hexWithAlpha(colour, 0.95));
  grad.addColorStop(1, hexWithAlpha(colour, 0));
  ctx.strokeStyle = grad;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - 84, y + 44);
  ctx.stroke();
  glow(ctx, x, y, 26, colour, 0.8);
  sparkle(ctx, x, y, 11, "#ffffff");
  disc(ctx, x, y, 3.4, "#ffffff");
}

// A round little crab with stalk eyes and big claws.
function crab(ctx, x, y, s, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(side * 14, 2 + i * 3);
      ctx.quadraticCurveTo(side * 26, 4 + i * 4, side * 30, 12 + i * 3);
      ctx.stroke();
    }
    // Claw arm + pincer.
    ctx.beginPath();
    ctx.moveTo(side * 12, -4);
    ctx.quadraticCurveTo(side * 26, -12, side * 28, -20);
    ctx.stroke();
    disc(ctx, side * 29, -23, 8, colour);
    polygon(ctx, [[side * 29, -23], [side * 40, -30], [side * 38, -18]], colour);
  }
  ellipse(ctx, 0, 0, 19, 13, colour);
  ellipse(ctx, -5, -4, 10, 6, "rgba(255,255,255,0.28)");
  for (const side of [-1, 1]) {
    strokeLine(ctx, side * 6, -10, side * 7, -19, colour, 3);
    disc(ctx, side * 7, -21, 4.4, "#ffffff");
    disc(ctx, side * 7, -21, 2.2, "#241a42");
  }
  ctx.strokeStyle = "rgba(90,20,20,0.7)";
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, 2, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

// A small sitting dog with a spot and a wagging tail.
function littleDog(ctx, x, y, s, colour = "#e8c9a0", spot = "#a8743c", collar = "#e8544e") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ellipse(ctx, 0, 16, 20, 4, "rgba(0,0,0,0.3)");
  ctx.strokeStyle = colour;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-16, 4);
  ctx.quadraticCurveTo(-28, -2, -26, -16);
  ctx.stroke();
  ellipse(ctx, 0, 2, 19, 14, colour);                    // body
  disc(ctx, -6, -2, 8, spot);                           // spot
  ellipse(ctx, -10, 14, 6, 4, colour);                  // paws
  ellipse(ctx, 12, 14, 6, 4, colour);
  disc(ctx, 17, -14, 11, colour);                       // head
  ellipse(ctx, 11, -20, 5, 10, spot, 0.5);              // floppy ear
  ellipse(ctx, 25, -10, 7, 5, colour);                  // muzzle
  disc(ctx, 31, -12, 3, "#241a42");                     // nose
  disc(ctx, 20, -17, 2.2, "#241a42");                   // eye
  disc(ctx, 24, -6, 3, "rgba(255,140,140,0.6)");        // cheek
  fillRoundRect(ctx, 8, -6, 15, 5, 2.5, collar);        // collar
  disc(ctx, 16, 1, 3, "#ffc95e");
  ctx.restore();
}

// A plump pigeon pecking at the ground.
function pigeon(ctx, x, y, s, colour = "#8a94b8") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ellipse(ctx, 0, 13, 16, 3.4, "rgba(0,0,0,0.3)");
  polygon(ctx, [[-14, 0], [-30, -8], [-28, 4], [-14, 6]], colour); // tail
  ellipse(ctx, 0, 0, 17, 12, colour);
  ellipse(ctx, -2, 3, 11, 7, "rgba(255,255,255,0.35)");
  ellipse(ctx, -4, -2, 10, 6, hexWithAlpha(colour, 0.75), -0.4);    // wing
  disc(ctx, 15, -11, 7.5, colour);                                   // head
  disc(ctx, 13, -6, 5, "#57c8a8");                                   // iridescent neck
  polygon(ctx, [[21, -13], [29, -10], [21, -8]], "#f2a541");        // beak
  disc(ctx, 17, -13, 1.9, "#241a42");
  strokeLine(ctx, -3, 11, -3, 16, "#e86a5e", 2.4);
  strokeLine(ctx, 5, 11, 5, 16, "#e86a5e", 2.4);
  ctx.restore();
}

// A round octopus with curling tentacles.
function octopus(ctx, x, y, s, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = colour;
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const bx = -22 + i * 9;
    ctx.lineWidth = 7 - Math.abs(i - 2.5);
    ctx.beginPath();
    ctx.moveTo(bx, 12);
    ctx.quadraticCurveTo(bx + (i % 2 ? 10 : -10), 26, bx + (i % 2 ? 16 : -16), 20);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 8, 24, Math.PI, 0);
  ctx.quadraticCurveTo(24, 18, 0, 18);
  ctx.quadraticCurveTo(-24, 18, -24, 8);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
  ellipse(ctx, -8, -8, 10, 7, "rgba(255,255,255,0.3)");
  for (const [sx, sy] of [[10, -14], [16, -4], [-16, -2]]) {
    disc(ctx, sx, sy, 3.4, "rgba(255,255,255,0.5)");
  }
  disc(ctx, -8, 4, 5, "#ffffff");
  disc(ctx, 9, 4, 5, "#ffffff");
  disc(ctx, -8, 5, 2.6, "#241a42");
  disc(ctx, 9, 5, 2.6, "#241a42");
  disc(ctx, -15, 11, 3.6, "rgba(255,140,170,0.65)");
  disc(ctx, 16, 11, 3.6, "rgba(255,140,170,0.65)");
  ctx.strokeStyle = "rgba(90,30,70,0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 10, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

// A snow bunny with long ears and a scarf.
function snowBunny(ctx, x, y, s, scarf) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ellipse(ctx, 0, 15, 19, 4, "rgba(90,110,160,0.35)");
  ellipse(ctx, -16, -30, 5.5, 17, "#f4f8ff", -0.22);   // ears
  ellipse(ctx, 2, -33, 5.5, 18, "#f4f8ff", 0.14);
  ellipse(ctx, -16, -30, 2.6, 11, "#ffb8c9", -0.22);
  ellipse(ctx, 2, -33, 2.6, 12, "#ffb8c9", 0.14);
  ellipse(ctx, 0, 2, 17, 14, "#f4f8ff");               // body
  disc(ctx, 2, -14, 12, "#f4f8ff");                    // head
  disc(ctx, 6, -16, 2, "#241a42");
  disc(ctx, 12, -12, 2.4, "#ff8ab0");
  disc(ctx, 10, -8, 3.4, "rgba(255,150,170,0.55)");
  fillRoundRect(ctx, -9, -6, 22, 6, 3, scarf);
  polygon(ctx, [[8, 0], [15, 0], [14, 12], [8, 10]], scarf);
  ellipse(ctx, -10, 14, 7, 4, "#f4f8ff");
  ellipse(ctx, 11, 14, 7, 4, "#f4f8ff");
  disc(ctx, -17, 6, 6, "#ffffff");                     // tail puff
  ctx.restore();
}

// A diamond kite with a bow tail.
function kite(ctx, x, y, s, colourA, colourB) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.16);
  polygon(ctx, [[0, -30 * s], [22 * s, 0], [0, 36 * s], [-22 * s, 0]], colourB);
  polygon(ctx, [[0, -30 * s], [22 * s, 0], [0, 0]], colourA);
  polygon(ctx, [[0, 36 * s], [-22 * s, 0], [0, 0]], colourA);
  strokeLine(ctx, 0, -30 * s, 0, 36 * s, "rgba(60,40,20,0.55)", 1.6);
  strokeLine(ctx, -22 * s, 0, 22 * s, 0, "rgba(60,40,20,0.55)", 1.6);
  ctx.restore();
  ctx.strokeStyle = "rgba(70,50,30,0.75)";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 36 * s);
  ctx.quadraticCurveTo(x - 16, y + 72 * s, x + 8, y + 108 * s);
  ctx.stroke();
  const bowColours = ["#ff8ab0", "#ffc95e", "#7ae0c8", "#ff8a5e"];
  for (let i = 0; i < 4; i++) {
    const t = (i + 1) / 5;
    const bx = x + 4 + Math.sin(t * 5.2) * 13;
    const by = y + 36 * s + t * 72 * s;
    polygon(ctx, [[bx, by], [bx - 9, by - 5], [bx - 9, by + 5]], bowColours[i]);
    polygon(ctx, [[bx, by], [bx + 9, by - 5], [bx + 9, by + 5]], bowColours[i]);
  }
}

// A tall sunflower.
function sunflower(ctx, x, y, s, petal = "#ffc95e") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  strokeLine(ctx, 0, 0, 0, -52, "#2c7d52", 5);
  ellipse(ctx, -12, -22, 13, 6, "#57a86e", -0.6);
  ellipse(ctx, 12, -34, 13, 6, "#2c7d52", 0.6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ellipse(ctx, Math.cos(a) * 17, -62 + Math.sin(a) * 17, 11, 5.5, petal, a);
  }
  disc(ctx, 0, -62, 14, "#7a4a20");
  disc(ctx, -4, -66, 2, "#5e3a16");
  disc(ctx, 5, -60, 2, "#5e3a16");
  disc(ctx, 0, -56, 2, "#5e3a16");
  ctx.restore();
}

// A parrot perched, with a long tail.
function parrot(ctx, x, y, s, body, wing) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  polygon(ctx, [[-4, 8], [-16, 44], [-6, 46], [4, 12]], wing);   // tail
  ellipse(ctx, 0, 0, 13, 19, body, 0.25);
  ellipse(ctx, 3, 4, 8, 12, "rgba(255,255,255,0.35)", 0.25);
  ellipse(ctx, -6, 0, 8, 15, wing, 0.35);                          // wing
  disc(ctx, 9, -19, 10, body);
  polygon(ctx, [[17, -23], [29, -17], [17, -12]], "#f2f2f2");     // beak
  polygon(ctx, [[17, -14], [25, -11], [17, -8]], "#d8d8e8");
  disc(ctx, 12, -21, 2.6, "#ffffff");
  disc(ctx, 12.6, -21, 1.5, "#241a42");
  disc(ctx, 15, -15, 3.4, "rgba(255,140,140,0.55)");
  for (let i = 0; i < 3; i++) {                                   // crest
    strokeLine(ctx, 4 + i * 3, -27, -2 + i * 5, -38, wing, 3.4);
  }
  strokeLine(ctx, -2, 17, -2, 24, "#8a94a8", 2.6);
  strokeLine(ctx, 6, 17, 6, 24, "#8a94a8", 2.6);
  ctx.restore();
}

// A dragonfly with glassy wings.
function dragonfly(ctx, x, y, s, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.3);
  ctx.scale(s, s);
  for (const [wx, wy, rot] of [[-4, -13, -0.7], [6, -14, -0.35], [-4, 13, 0.7], [6, 14, 0.35]]) {
    ellipse(ctx, wx, wy, 17, 5.5, "rgba(210,240,255,0.55)", rot);
  }
  ellipse(ctx, 0, 0, 24, 4.6, colour);
  disc(ctx, 24, 0, 6, colour);
  disc(ctx, 27, -3, 3.2, "#241a42");
  disc(ctx, 27, 3, 3.2, "#241a42");
  for (let i = 0; i < 4; i++) {
    strokeLine(ctx, 14 - i * 9, -4, 14 - i * 9, 4, "rgba(255,255,255,0.6)", 2);
  }
  ctx.restore();
}

// A duck gliding on water.
function duck(ctx, x, y, s, colour = "#ffd94e") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = "rgba(190,225,255,0.65)";
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.ellipse(-6, 12, 30, 6, 0, 0.15 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  polygon(ctx, [[-18, -2], [-32, -12], [-26, 2]], colour);        // tail
  ellipse(ctx, 0, 0, 22, 13, colour);
  ellipse(ctx, -4, 0, 13, 8, hexWithAlpha(colour, 0.7), -0.25);    // wing
  disc(ctx, 18, -14, 10, colour);                                  // head
  polygon(ctx, [[26, -16], [40, -12], [26, -8]], "#f28c2e");      // bill
  disc(ctx, 21, -16, 2.2, "#241a42");
  disc(ctx, 24, -10, 3.2, "rgba(255,150,110,0.6)");
  ctx.restore();
}

// A hedgehog with a leaf on its spines.
function hedgehog(ctx, x, y, s, leaf) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ellipse(ctx, 0, 13, 22, 4, "rgba(0,0,0,0.3)");
  ctx.fillStyle = "#6e4a2c";
  ctx.beginPath();
  ctx.arc(0, 8, 22, Math.PI, 0);
  ctx.quadraticCurveTo(22, 14, 0, 14);
  ctx.quadraticCurveTo(-22, 14, -22, 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#8a6238";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  for (let i = 0; i < 14; i++) {
    const a = Math.PI + (i / 13) * Math.PI;
    const bx = Math.cos(a) * 19, by = 8 + Math.sin(a) * 19;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a) * 7, by + Math.sin(a) * 7);
    ctx.stroke();
  }
  ellipse(ctx, 21, 4, 10, 8, "#e8c9a0");               // face
  disc(ctx, 30, 2, 2.8, "#241a42");                    // nose
  disc(ctx, 22, 0, 2, "#241a42");                     // eye
  disc(ctx, 25, 7, 3, "rgba(255,140,140,0.55)");
  ellipse(ctx, -6, -16, 9, 4.6, leaf, -0.5);           // leaf hat
  strokeLine(ctx, -13, -13, 1, -19, hexWithAlpha(leaf, 0.8), 1.8);
  ellipse(ctx, -10, 13, 5, 3.4, "#e8c9a0");
  ellipse(ctx, 12, 13, 5, 3.4, "#e8c9a0");
  ctx.restore();
}

// ---- the twenty-four extras, two per original scene ---------------

export function extraGullhaven(ctx, twin) {
  if (!twin) paperPlane(ctx, 442, 62, 1);
  crab(ctx, 345, 506, 0.95, twin ? "#2a9d8f" : "#e8544e");
}

export function extraMarket(ctx, twin) {
  if (!twin) shootingStar(ctx, 96, 52);
  littleDog(ctx, 215, 500, 0.95, "#e8c9a0", "#a8743c", twin ? "#2a9d8f" : "#e8544e");
}

export function extraObservatory(ctx, twin) {
  if (!twin) shootingStar(ctx, 512, 196, "#b8ffe8");
  sittingCat(ctx, 468, 496, 0.95, "#2b2140", twin);
}

export function extraAquarium(ctx, twin) {
  octopus(ctx, 66, 302, 1, twin ? "#ff8ab0" : "#9a5fd0");
  crab(ctx, 345, 498, 0.9, twin ? "#f2a541" : "#e8544e");
}

export function extraTrain(ctx, twin) {
  if (!twin) shootingStar(ctx, 548, 60);
  pigeon(ctx, 552, 498, 0.95, twin ? "#c8a8ff" : "#8a94b8");
}

export function extraWinter(ctx, twin) {
  if (!twin) {
    // A quiet aurora ribbon over the rooftops.
    for (let band = 0; band < 3; band++) {
      ctx.save();
      ctx.globalAlpha = 0.34 - band * 0.09;
      ctx.strokeStyle = ["#5ee0a0", "#63b8e0", "#c8a8ff"][band];
      ctx.lineWidth = 13 - band * 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-10, 66 + band * 14);
      ctx.bezierCurveTo(90, 26 + band * 12, 190, 84 + band * 12, 300, 44 + band * 12);
      ctx.stroke();
      ctx.restore();
    }
  }
  snowBunny(ctx, 205, 502, 0.95, twin ? "#2a9d8f" : "#e8544e");
}

export function extraBalloon(ctx, twin) {
  if (!twin) kite(ctx, 205, 56, 0.9, "#e8544e", "#ffc95e");
  sunflower(ctx, 535, 528, 0.95, twin ? "#ff8ab0" : "#ffc95e");
}

export function extraDesert(ctx, twin) {
  if (!twin) {
    // A lone distant camel crossing the far dune.
    ctx.save();
    ctx.translate(315, 316);
    ctx.fillStyle = "rgba(70,36,60,0.85)";
    ellipse(ctx, 0, 0, 17, 8, "rgba(70,36,60,0.85)");
    disc(ctx, -4, -8, 7, "rgba(70,36,60,0.85)");
    disc(ctx, 7, -7, 6, "rgba(70,36,60,0.85)");
    ctx.strokeStyle = "rgba(70,36,60,0.85)";
    ctx.lineWidth = 3.6;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(15, -4); ctx.quadraticCurveTo(24, -14, 27, -20); ctx.stroke();
    disc(ctx, 28, -21, 4.6, "rgba(70,36,60,0.85)");
    for (const lx of [-12, -6, 8, 14]) {
      ctx.beginPath(); ctx.moveTo(lx, 6); ctx.lineTo(lx + 1, 20); ctx.stroke();
    }
    ctx.restore();
  }
  // A little flowering cactus in the foreground sand.
  ctx.save();
  ctx.translate(170, 528);
  ellipse(ctx, 0, 2, 24, 5, "rgba(90,40,50,0.4)");
  fillRoundRect(ctx, -8, -46, 16, 48, 8, "#2c7d52");
  fillRoundRect(ctx, -24, -34, 11, 24, 5.5, "#2c7d52");
  fillRoundRect(ctx, -24, -16, 18, 9, 4.5, "#2c7d52");
  fillRoundRect(ctx, 13, -28, 11, 20, 5.5, "#35935f");
  fillRoundRect(ctx, 6, -14, 18, 9, 4.5, "#35935f");
  strokeLine(ctx, -3, -42, -3, -4, "rgba(255,255,255,0.25)", 2.4);
  const bloom = twin ? "#ffd94e" : "#ff5ea8";
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, Math.cos(a) * 7, -52 + Math.sin(a) * 7, 6, 3.6, bloom, a);
  }
  disc(ctx, 0, -52, 4.4, "#fff3cf");
  ctx.restore();
}

export function extraJungle(ctx, twin) {
  parrot(ctx, 64, 76, 0.95,
    twin ? "#2a8fb0" : "#e8544e", twin ? "#63b8e0" : "#2a9d8f");
  if (!twin) dragonfly(ctx, 352, 498, 0.95, "#63b8e0");
}

export function extraVenice(ctx, twin) {
  if (!twin) {
    // A little flock of pigeons crossing the dusk.
    for (const [px, py, s] of [[292, 84, 1], [330, 66, 0.8], [362, 92, 0.9], [258, 104, 0.7]]) {
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(s, s);
      ellipse(ctx, 0, 0, 13, 7, "#aab4d4");
      disc(ctx, 12, -4, 5.4, "#8a94b8");
      polygon(ctx, [[16, -6], [24, -3], [16, -1]], "#f2a541");
      polygon(ctx, [[-12, 0], [-24, -6], [-22, 4]], "#8a94b8");
      ellipse(ctx, -2, -9, 13, 5, "#c3cbe8", -0.55);
      ctx.restore();
    }
  }
  duck(ctx, 302, 510, 0.95, twin ? "#ffffff" : "#ffd94e");
}

export function extraBakery(ctx, twin) {
  // A framed picture on the wall: a heart in A, a star in B.
  fillRoundRect(ctx, 192, 238, 62, 62, 6, "#8a6238");
  fillRoundRect(ctx, 198, 244, 50, 50, 4, "#fff6e6");
  if (twin) {
    starShape(ctx, 223, 269, 17, "#f2a541");
  } else {
    ctx.fillStyle = "#e8544e";
    ctx.beginPath();
    ctx.moveTo(223, 286);
    ctx.bezierCurveTo(196, 264, 204, 246, 216, 252);
    ctx.bezierCurveTo(220, 254, 223, 258, 223, 262);
    ctx.bezierCurveTo(223, 258, 226, 254, 230, 252);
    ctx.bezierCurveTo(242, 246, 250, 264, 223, 286);
    ctx.fill();
  }
  // A flour sack by the counter, its patch recoloured in B.
  ctx.save();
  ctx.translate(72, 528);
  ellipse(ctx, 0, 2, 30, 6, "rgba(90,60,30,0.35)");
  ctx.fillStyle = "#e8dcc0";
  ctx.beginPath();
  ctx.moveTo(-24, 0);
  ctx.quadraticCurveTo(-28, -38, -14, -48);
  ctx.lineTo(14, -48);
  ctx.quadraticCurveTo(28, -38, 24, 0);
  ctx.closePath();
  ctx.fill();
  fillRoundRect(ctx, -15, -56, 30, 12, 5, "#d8c8a4");
  ctx.fillStyle = twin ? "#2a9d8f" : "#e8544e";
  ctx.fillRect(-13, -34, 26, 20);
  ctx.fillStyle = "#fff6e6";
  ctx.font = "bold 11px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("FLOUR", 0, -20);
  ellipse(ctx, 16, -52, 12, 5, "#ffffff");
  ctx.restore();
}

export function extraAutumn(ctx, twin) {
  if (!twin) shootingStar(ctx, 438, 72);
  hedgehog(ctx, 315, 516, 0.95, twin ? "#f2a541" : "#57a86e");
}
