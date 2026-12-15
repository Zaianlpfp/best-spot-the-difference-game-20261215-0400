// paint-kit.js — shared brushes for every Tiny Weather scene.
// Every scene is painted procedurally on a 600x540 stage, twice (twin A
// and twin B) from the same seeded random stream, so the two pictures
// are identical except where a painter deliberately changes a detail.

export const STAGE_W = 600;
export const STAGE_H = 540;

// Deterministic random stream: same seed, same stars, every repaint.
export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function verticalSky(ctx, stops, w = STAGE_W, h = STAGE_H) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, colour] of stops) grad.addColorStop(at, colour);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  return grad;
}

export function glow(ctx, x, y, radius, colour, alpha = 0.55) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
  grad.addColorStop(0, hexWithAlpha(colour, alpha));
  grad.addColorStop(1, hexWithAlpha(colour, 0));
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export function hexWithAlpha(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

export function disc(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour, rotation = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

export function fillRoundRect(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fill();
}

export function polygon(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, colour, width = 2, cap = "round") {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

// A field of stars; a few get a four-point sparkle so the sky twinkles
// even in a still screenshot.
export function starField(ctx, rand, count, maxY, colour = "#ffffff", maxR = 1.9) {
  for (let i = 0; i < count; i++) {
    const x = rand() * STAGE_W;
    const y = rand() * maxY;
    const r = 0.5 + rand() * maxR;
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    disc(ctx, x, y, r, colour);
    if (rand() > 0.93) sparkle(ctx, x, y, 5 + rand() * 6, colour);
  }
  ctx.globalAlpha = 1;
}

export function sparkle(ctx, x, y, size, colour = "#ffe9a8") {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x, y, x + size, y);
  ctx.quadraticCurveTo(x, y, x, y + size);
  ctx.quadraticCurveTo(x, y, x - size, y);
  ctx.quadraticCurveTo(x, y, x, y - size);
  ctx.fill();
}

// Puffy storybook cloud built from overlapping ellipses.
export function cloud(ctx, x, y, scale, colour, alpha = 0.9) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ellipse(ctx, x, y, 52 * scale, 17 * scale, colour);
  ellipse(ctx, x - 34 * scale, y + 5 * scale, 34 * scale, 13 * scale, colour);
  ellipse(ctx, x + 36 * scale, y + 5 * scale, 36 * scale, 14 * scale, colour);
  ellipse(ctx, x - 8 * scale, y - 12 * scale, 30 * scale, 16 * scale, colour);
  ellipse(ctx, x + 20 * scale, y - 9 * scale, 24 * scale, 13 * scale, colour);
  ctx.restore();
}

// Crescent moon with a soft halo; `flip` mirrors the horns.
export function crescentMoon(ctx, x, y, r, colour = "#ffeec2", flip = false) {
  glow(ctx, x, y, r * 3.1, "#ffdf8e", 0.35);
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(0, 0, r, Math.PI * 0.32, Math.PI * 1.68, false);
  ctx.quadraticCurveTo(r * -0.75, 0, Math.cos(Math.PI * 0.32) * r, Math.sin(Math.PI * 0.32) * r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function fullMoon(ctx, x, y, r, colour = "#fdf3d0") {
  glow(ctx, x, y, r * 3.4, "#ffe9a8", 0.4);
  disc(ctx, x, y, r, colour);
  disc(ctx, x - r * 0.34, y - r * 0.2, r * 0.16, "rgba(214,188,130,0.55)");
  disc(ctx, x + r * 0.3, y + r * 0.34, r * 0.12, "rgba(214,188,130,0.5)");
  disc(ctx, x + r * 0.44, y - r * 0.42, r * 0.09, "rgba(214,188,130,0.45)");
}

// Little bird: two arcs, the universal shorthand for a gull.
export function gull(ctx, x, y, size, colour = "#2b2a4a", flap = 0.55) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = Math.max(1.6, size * 0.14);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - size, y + size * flap * 0.4);
  ctx.quadraticCurveTo(x - size * 0.45, y - size * flap, x, y);
  ctx.quadraticCurveTo(x + size * 0.45, y - size * flap, x + size, y + size * flap * 0.4);
  ctx.stroke();
}

// String of festoon lights sagging between two points.
export function festoonLights(ctx, x1, y1, x2, y2, sag, bulbs, palette, rand) {
  ctx.strokeStyle = "rgba(20,16,46,0.75)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.stroke();
  for (let i = 1; i < bulbs; i++) {
    const t = i / bulbs;
    const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag * 2;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    const colour = palette[i % palette.length];
    strokeLine(ctx, x, y, x, y + 5, "rgba(20,16,46,0.8)", 1.4);
    glow(ctx, x, y + 10, 13, colour, 0.5);
    disc(ctx, x, y + 10, 4.2, colour);
    disc(ctx, x - 1.3, y + 8.4, 1.4, "#ffffff");
    if (rand && rand() > 0.8) sparkle(ctx, x + 7, y + 3, 4, "#fff3cf");
  }
}

// Triangular bunting flags along a sagging rope.
export function bunting(ctx, x1, y1, x2, y2, sag, flags, palette) {
  ctx.strokeStyle = "rgba(30,24,60,0.8)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    const t0 = (i + 0.12) / flags, t1 = (i + 0.88) / flags;
    const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag * 2;
    const at = (t) => [
      (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2,
      (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2,
    ];
    const [ax, ay] = at(t0), [bx, by] = at(t1);
    const cx = (ax + bx) / 2, cy = (ay + by) / 2 + 17;
    polygon(ctx, [[ax, ay], [bx, by], [cx, cy]], palette[i % palette.length]);
  }
}

// A lit window with cross frame; `lit=false` paints it dark glass.
export function windowPane(ctx, x, y, w, h, lit, frame = "#2b2140") {
  fillRoundRect(ctx, x - 2, y - 2, w + 4, h + 4, 3, frame);
  if (lit) {
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, "#ffe9a3");
    grad.addColorStop(1, "#ffb340");
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
    glow(ctx, x + w / 2, y + h / 2, w * 1.15, "#ffc95e", 0.35);
  } else {
    ctx.fillStyle = "#26335e";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(190,215,255,0.35)";
    polygon(ctx, [[x + 2, y + h - 2], [x + w * 0.55, y + 2], [x + w * 0.8, y + 2], [x + w * 0.28, y + h - 2]]);
  }
  strokeLine(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  strokeLine(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}

// Sitting cat silhouette with a curled tail; `tailUp` changes the pose.
export function sittingCat(ctx, x, y, scale, colour = "#1d1838", tailUp = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = colour;
  ellipse(ctx, 0, 0, 13, 15, colour);            // body
  disc(ctx, 0, -19, 9.5, colour);                // head
  polygon(ctx, [[-8, -24], [-3, -24], [-8.5, -33]], colour); // ears
  polygon(ctx, [[8, -24], [3, -24], [8.5, -33]], colour);
  ellipse(ctx, -6, 13, 7, 4, colour);            // paws
  ellipse(ctx, 6, 13, 7, 4, colour);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 4.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  if (tailUp) {
    ctx.moveTo(11, 8);
    ctx.quadraticCurveTo(24, 2, 20, -18);
  } else {
    ctx.moveTo(11, 10);
    ctx.quadraticCurveTo(26, 14, 27, 2);
  }
  ctx.stroke();
  ctx.restore();
}

// Pine tree: layered triangles on a trunk, optional snow dusting.
export function pineTree(ctx, x, y, height, colour = "#14463c", snow = false) {
  const w = height * 0.42;
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(x - height * 0.035, y - height * 0.12, height * 0.07, height * 0.12);
  for (let i = 0; i < 3; i++) {
    const tierY = y - height * (0.1 + i * 0.27);
    const tierW = w * (1 - i * 0.24);
    polygon(ctx, [
      [x - tierW / 2, tierY],
      [x + tierW / 2, tierY],
      [x, tierY - height * 0.42],
    ], colour);
    if (snow) {
      polygon(ctx, [
        [x - tierW * 0.2, tierY - height * 0.3],
        [x + tierW * 0.2, tierY - height * 0.3],
        [x, tierY - height * 0.42],
      ], "rgba(240,248,255,0.9)");
    }
  }
}

// Wavy horizontal water lines with a sun/moon glitter path.
export function waterShimmer(ctx, rand, top, bottom, glitterX, colours) {
  for (let y = top + 6; y < bottom; y += 9) {
    const depth = (y - top) / (bottom - top);
    for (let i = 0; i < 26; i++) {
      const x = rand() * STAGE_W;
      const len = 8 + rand() * 26 * (0.4 + depth);
      const nearGlitter = Math.abs(x - glitterX) < 46 + depth * 60;
      ctx.globalAlpha = nearGlitter ? 0.5 + rand() * 0.5 : 0.14 + rand() * 0.3;
      ctx.strokeStyle = nearGlitter ? colours[0] : colours[1];
      ctx.lineWidth = 1.6 + depth * 1.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - len / 2, y + (rand() - 0.5) * 3);
      ctx.lineTo(x + len / 2, y + (rand() - 0.5) * 3);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

// Soft vignette + paper grain so flat vector shapes feel painted.
export function finishPainting(ctx, rand, vignette = "rgba(10,6,32,0.30)") {
  const grad = ctx.createRadialGradient(300, 250, 240, 300, 280, 470);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, vignette);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  for (let i = 0; i < 900; i++) {
    ctx.globalAlpha = rand() * 0.05;
    disc(ctx, rand() * STAGE_W, rand() * STAGE_H, 0.8, rand() > 0.5 ? "#ffffff" : "#120c2e");
  }
  ctx.globalAlpha = 1;
}
