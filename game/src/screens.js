// screens.js — the scene map (choose your hunt), and the overlays
// for pausing, clearing a scene and running out of daylight.
// The map cards are live thumbnails of the real painted scenes.

import { disc, ellipse, fillRoundRect, glow, roundRectPath, sparkle } from "./paint-kit.js";
import { FONT_DISPLAY, FONT_UI, LAYOUT, drawButton, drawStars, formatTime } from "./hud.js";

export function drawSceneMap(ctx, state, buttons) {
  const { scenes, thumbs, progress, totalScore, hover, time, zen } = state;
  const totalDiffs = scenes.reduce((sum, s) => sum + s.differences.length, 0);
  ctx.textAlign = "center";
  glow(ctx, LAYOUT.width / 2, 44, 200, "#ffb340", 0.20);
  disc(ctx, LAYOUT.width / 2 - 252, 38, 16, "#ffc95e");
  ellipse(ctx, LAYOUT.width / 2 - 252, 50, 26, 10.4, "#e8eefc");
  ellipse(ctx, LAYOUT.width / 2 - 268, 54, 16, 7.6, "#d8e2f8");
  ellipse(ctx, LAYOUT.width / 2 - 236, 54, 16, 7.6, "#eef3ff");
  ctx.fillStyle = "#fff3e0";
  ctx.font = `bold 46px ${FONT_DISPLAY}`;
  ctx.fillText("TINY WEATHER", LAYOUT.width / 2 + 22, 58);
  ctx.fillStyle = "#ffd98a";
  ctx.font = `italic 600 22px ${FONT_DISPLAY}`;
  ctx.fillText(`Twelve painted scenes · ${totalDiffs} hidden differences · ten in every scene`,
    LAYOUT.width / 2, 88);
  ctx.fillStyle = "rgba(255,243,224,0.8)";
  ctx.font = `15.5px ${FONT_UI}`;
  ctx.fillText(zen
    ? "Zen mode: no clock, no penalties — just you and the pictures · click either picture to claim a find"
    : "Two near-identical pictures side by side · click either picture to claim a find · wrong clicks cost 5 seconds",
    LAYOUT.width / 2, 112);
  // Zen mode toggle, top right.
  drawButton(ctx, buttons, "zen", 1046, 22, 212, 42,
    zen ? "☯ Zen mode: ON" : "☯ Zen mode: off",
    { hover, active: zen, accent: "#7ae0c8", fontSize: 17 });
  ctx.fillStyle = "rgba(255,243,224,0.6)";
  ctx.font = `13px ${FONT_UI}`;
  ctx.textAlign = "center";
  ctx.fillText("no timer · no penalties (Z)", 1152, 82);

  const cardW = 290, cardH = 172, gap = 22, gapY = 12;
  const startX = (LAYOUT.width - (cardW * 4 + gap * 3)) / 2;
  scenes.forEach((scene, i) => {
    const x = startX + (i % 4) * (cardW + gap);
    const y = 124 + Math.floor(i / 4) * (cardH + gapY);
    const id = `scene-${i}`;
    const isHover = hover === id;
    const lift = isHover ? -6 : 0;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.55)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    fillRoundRect(ctx, x, y + lift, cardW, cardH, 20, "#241a4e");
    ctx.restore();
    ctx.strokeStyle = isHover ? scene.accent : "rgba(255,233,201,0.3)";
    ctx.lineWidth = isHover ? 3 : 1.6;
    roundRectPath(ctx, x, y + lift, cardW, cardH, 20);
    ctx.stroke();
    // Live thumbnail strip of the painted scene.
    ctx.save();
    roundRectPath(ctx, x + 10, y + lift + 8, cardW - 20, 80, 11);
    ctx.clip();
    ctx.drawImage(thumbs[i], 0, 210, 1200, 428, x + 10, y + lift + 8, cardW - 20, 80);
    ctx.restore();
    ctx.strokeStyle = "rgba(255,233,201,0.25)";
    ctx.lineWidth = 1.4;
    roundRectPath(ctx, x + 10, y + lift + 8, cardW - 20, 80, 11);
    ctx.stroke();
    // Difference-count badge on the thumbnail corner.
    fillRoundRect(ctx, x + cardW - 140, y + lift + 14, 122, 24, 12, "rgba(16,11,40,0.82)");
    ctx.strokeStyle = scene.accent;
    ctx.lineWidth = 1.6;
    roundRectPath(ctx, x + cardW - 140, y + lift + 14, 122, 24, 12);
    ctx.stroke();
    ctx.fillStyle = "#fff3e0";
    ctx.font = `bold 12.5px ${FONT_UI}`;
    ctx.textAlign = "center";
    ctx.fillText(`${scene.differences.length} DIFFERENCES`, x + cardW - 79, y + lift + 30);

    ctx.textAlign = "left";
    ctx.fillStyle = scene.accent;
    ctx.font = `bold 11.5px ${FONT_UI}`;
    ctx.fillText(`SCENE ${i + 1} OF ${scenes.length} · ${scene.difficulty.toUpperCase()}`,
      x + 18, y + lift + 106);
    ctx.fillStyle = "#fff3e0";
    let titleSize = 20;
    ctx.font = `bold ${titleSize}px ${FONT_DISPLAY}`;
    while (ctx.measureText(scene.title).width > cardW - 36 && titleSize > 14) {
      titleSize -= 1;
      ctx.font = `bold ${titleSize}px ${FONT_DISPLAY}`;
    }
    ctx.fillText(scene.title, x + 18, y + lift + 129);
    ctx.fillStyle = "rgba(255,243,224,0.7)";
    ctx.font = `italic 13.5px ${FONT_DISPLAY}`;
    ctx.fillText(scene.subtitle, x + 18, y + lift + 148);
    drawStars(ctx, x + cardW - 52, y + lift + 160, progress.stars[i] || 0, 10);
    const best = progress.best[i];
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(255,217,138,0.9)";
    ctx.font = `600 12px ${FONT_UI}`;
    ctx.fillText(best ? `Best ${best.toLocaleString("en-US")} · ${formatTime(scene.timeLimit)} on the clock`
      : `${formatTime(scene.timeLimit)} · 3 hints · brass lens`,
      x + 18, y + lift + 163);
    buttons.push({ id, x, y: y + lift, w: cardW, h: cardH });
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,243,224,0.75)";
  ctx.font = `16px ${FONT_UI}`;
  const cleared = progress.stars.filter((s) => s > 0).length;
  ctx.fillText(cleared === scenes.length
    ? `All ${scenes.length} scenes cleared · total best ${totalScore.toLocaleString("en-US")} · replay to chase three stars everywhere`
    : `Pick a scene to begin (keys 1–9, 0, −, =) · finds in a row build your combo · ${cleared} of ${scenes.length} scenes cleared`,
    LAYOUT.width / 2, 684);
  sparkle(ctx, 150 + 8 * Math.sin(time * 0.002), 84, 8, "#ffe9a3");
  sparkle(ctx, 1130, 104 + 8 * Math.cos(time * 0.002), 7, "#b8ffe8");
}

function overlayCard(ctx, w, h) {
  ctx.fillStyle = "rgba(10,7,32,0.62)";
  ctx.fillRect(0, 0, LAYOUT.width, LAYOUT.height);
  const x = (LAYOUT.width - w) / 2, y = (LAYOUT.height - h) / 2;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 16;
  fillRoundRect(ctx, x, y, w, h, 24, "#221848");
  ctx.restore();
  ctx.strokeStyle = "rgba(255,217,138,0.55)";
  ctx.lineWidth = 2;
  roundRectPath(ctx, x, y, w, h, 24);
  ctx.stroke();
  return { x, y };
}

export function drawPauseOverlay(ctx, state, buttons) {
  const { x, y } = overlayCard(ctx, 460, 330);
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff3e0";
  ctx.font = `bold 42px ${FONT_DISPLAY}`;
  ctx.fillText("Paused", LAYOUT.width / 2, y + 78);
  ctx.fillStyle = "rgba(255,243,224,0.75)";
  ctx.font = `italic 18px ${FONT_DISPLAY}`;
  ctx.fillText("The tiny weather holds its breath…", LAYOUT.width / 2, y + 112);
  drawButton(ctx, buttons, "resume", x + 110, y + 142, 240, 48, "Keep hunting",
    { hover: state.hover, active: true, fontSize: 18 });
  drawButton(ctx, buttons, "restart", x + 110, y + 204, 240, 44, "Restart scene",
    { hover: state.hover, fontSize: 16 });
  drawButton(ctx, buttons, "map", x + 110, y + 260, 240, 44, "Scene map",
    { hover: state.hover, fontSize: 16 });
}

export function drawWinOverlay(ctx, state, buttons) {
  const { scene, stars, score, timeLeft, wrongClicks, hintsUsed, isLast, hover, time, zen } = state;
  const { x, y } = overlayCard(ctx, 560, 430);
  ctx.textAlign = "center";
  glow(ctx, LAYOUT.width / 2, y + 96, 150, "#ffc95e", 0.30);
  drawStars(ctx, LAYOUT.width / 2, y + 92, stars, 34);
  ctx.fillStyle = "#fff3e0";
  ctx.font = `bold 40px ${FONT_DISPLAY}`;
  ctx.fillText("Scene cleared!", LAYOUT.width / 2, y + 168);
  ctx.fillStyle = scene.accent;
  ctx.font = `italic 600 20px ${FONT_DISPLAY}`;
  ctx.fillText(`Every difference in ${scene.title} found`, LAYOUT.width / 2, y + 198);

  const rows = [
    ["Score", score.toLocaleString("en-US")],
    zen ? ["Mode", "☯ Zen — no clock"] : ["Time to spare", formatTime(timeLeft)],
    ["Wrong clicks", String(wrongClicks)],
    ["Hints used", String(hintsUsed)],
  ];
  rows.forEach(([label, value], i) => {
    const ry = y + 238 + i * 32;
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(255,243,224,0.7)";
    ctx.font = `16px ${FONT_UI}`;
    ctx.fillText(label, x + 130, ry);
    ctx.textAlign = "right";
    ctx.fillStyle = "#ffd98a";
    ctx.font = `bold 18px ${FONT_UI}`;
    ctx.fillText(value, x + 430, ry);
  });

  ctx.textAlign = "center";
  if (!isLast) {
    drawButton(ctx, buttons, "next", x + 70, y + 372, 200, 46, "Next scene →",
      { hover, active: true, fontSize: 17 });
    drawButton(ctx, buttons, "map", x + 290, y + 372, 200, 46, "Scene map",
      { hover, fontSize: 17 });
  } else {
    drawButton(ctx, buttons, "map", x + 70, y + 372, 200, 46, "Scene map",
      { hover, active: true, fontSize: 17 });
    drawButton(ctx, buttons, "restart", x + 290, y + 372, 200, 46, "Hunt again",
      { hover, fontSize: 17 });
  }
  // Confetti sparkles drifting over the card.
  for (let i = 0; i < 26; i++) {
    const px = x + 30 + ((i * 197) % 500);
    const py = y + 24 + ((i * 89 + Math.floor(time * 0.03)) % 380);
    ctx.globalAlpha = 0.35 + 0.5 * Math.abs(Math.sin(time * 0.003 + i));
    sparkle(ctx, px, py, 5 + (i % 3) * 2,
      ["#ffc95e", "#7ae0c8", "#ff8ab0", "#c8a8ff"][i % 4]);
  }
  ctx.globalAlpha = 1;
}

export function drawLoseOverlay(ctx, state, buttons) {
  const { scene, foundCount, total, hover } = state;
  const { x, y } = overlayCard(ctx, 520, 360);
  ctx.textAlign = "center";
  disc(ctx, LAYOUT.width / 2, y + 74, 26, "#8aa8d8");
  ellipse(ctx, LAYOUT.width / 2, y + 94, 42, 16, "#5e6e9e");
  ctx.fillStyle = "#fff3e0";
  ctx.font = `bold 38px ${FONT_DISPLAY}`;
  ctx.fillText("Out of daylight", LAYOUT.width / 2, y + 152);
  ctx.fillStyle = "rgba(255,243,224,0.8)";
  ctx.font = `italic 19px ${FONT_DISPLAY}`;
  ctx.fillText(`You found ${foundCount} of ${total} in ${scene.title}.`,
    LAYOUT.width / 2, y + 186);
  ctx.font = `16px ${FONT_UI}`;
  ctx.fillStyle = "rgba(255,243,224,0.65)";
  ctx.fillText("The remaining differences stay hidden — for now.",
    LAYOUT.width / 2, y + 214);
  drawButton(ctx, buttons, "restart", x + 60, y + 248, 190, 48, "Try again",
    { hover, active: true, fontSize: 17 });
  drawButton(ctx, buttons, "map", x + 270, y + 248, 190, 48, "Scene map",
    { hover, fontSize: 17 });
}
