// screens.js — the scene map (choose your hunt), and the overlays
// for pausing, clearing a scene and running out of daylight.
// The map cards are live thumbnails of the real painted scenes.

import { disc, ellipse, fillRoundRect, glow, roundRectPath, sparkle } from "./paint-kit.js";
import { FONT_DISPLAY, FONT_UI, LAYOUT, drawButton, drawStars, formatTime } from "./hud.js";

export function drawSceneMap(ctx, state, buttons) {
  const { scenes, thumbs, progress, totalScore, hover, time } = state;
  const totalDiffs = scenes.reduce((sum, s) => sum + s.differences.length, 0);
  ctx.textAlign = "center";
  glow(ctx, LAYOUT.width / 2, 52, 200, "#ffb340", 0.20);
  disc(ctx, LAYOUT.width / 2 - 252, 46, 17, "#ffc95e");
  ellipse(ctx, LAYOUT.width / 2 - 252, 59, 27, 11, "#e8eefc");
  ellipse(ctx, LAYOUT.width / 2 - 269, 63, 17, 8, "#d8e2f8");
  ellipse(ctx, LAYOUT.width / 2 - 235, 63, 17, 8, "#eef3ff");
  ctx.fillStyle = "#fff3e0";
  ctx.font = `bold 52px ${FONT_DISPLAY}`;
  ctx.fillText("TINY WEATHER", LAYOUT.width / 2 + 22, 70);
  ctx.fillStyle = "#ffd98a";
  ctx.font = `italic 600 23px ${FONT_DISPLAY}`;
  ctx.fillText(`Six painted scenes · ${totalDiffs} hidden differences · ten in every scene`,
    LAYOUT.width / 2, 104);
  ctx.fillStyle = "rgba(255,243,224,0.8)";
  ctx.font = `16px ${FONT_UI}`;
  ctx.fillText("Two near-identical pictures side by side · click either picture to claim a find · wrong clicks cost 5 seconds",
    LAYOUT.width / 2, 130);

  const cardW = 372, cardH = 238, gap = 34, gapY = 16;
  const startX = (LAYOUT.width - (cardW * 3 + gap * 2)) / 2;
  scenes.forEach((scene, i) => {
    const x = startX + (i % 3) * (cardW + gap);
    const y = 148 + Math.floor(i / 3) * (cardH + gapY);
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
    roundRectPath(ctx, x + 12, y + lift + 10, cardW - 24, 124, 13);
    ctx.clip();
    ctx.drawImage(thumbs[i], 0, 210, 1200, 428, x + 12, y + lift + 10, cardW - 24, 124);
    ctx.restore();
    ctx.strokeStyle = "rgba(255,233,201,0.25)";
    ctx.lineWidth = 1.4;
    roundRectPath(ctx, x + 12, y + lift + 10, cardW - 24, 124, 13);
    ctx.stroke();
    // Difference-count badge on the thumbnail corner.
    fillRoundRect(ctx, x + cardW - 150, y + lift + 18, 130, 26, 13, "rgba(16,11,40,0.82)");
    ctx.strokeStyle = scene.accent;
    ctx.lineWidth = 1.6;
    roundRectPath(ctx, x + cardW - 150, y + lift + 18, 130, 26, 13);
    ctx.stroke();
    ctx.fillStyle = "#fff3e0";
    ctx.font = `bold 13.5px ${FONT_UI}`;
    ctx.textAlign = "center";
    ctx.fillText(`${scene.differences.length} DIFFERENCES`, x + cardW - 85, y + lift + 36);

    ctx.textAlign = "left";
    ctx.fillStyle = scene.accent;
    ctx.font = `bold 13px ${FONT_UI}`;
    ctx.fillText(`SCENE ${i + 1} OF ${scenes.length} · ${scene.difficulty.toUpperCase()}`,
      x + 22, y + lift + 156);
    ctx.fillStyle = "#fff3e0";
    let titleSize = 24;
    ctx.font = `bold ${titleSize}px ${FONT_DISPLAY}`;
    while (ctx.measureText(scene.title).width > cardW - 44 && titleSize > 16) {
      titleSize -= 1;
      ctx.font = `bold ${titleSize}px ${FONT_DISPLAY}`;
    }
    ctx.fillText(scene.title, x + 22, y + lift + 184);
    ctx.fillStyle = "rgba(255,243,224,0.7)";
    ctx.font = `italic 15.5px ${FONT_DISPLAY}`;
    ctx.fillText(scene.subtitle, x + 22, y + lift + 206);
    drawStars(ctx, x + cardW - 62, y + lift + 218, progress.stars[i] || 0, 12);
    const best = progress.best[i];
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(255,217,138,0.9)";
    ctx.font = `600 13.5px ${FONT_UI}`;
    ctx.fillText(best ? `Best ${best.toLocaleString("en-US")} · ${formatTime(scene.timeLimit)} on the clock`
      : `${formatTime(scene.timeLimit)} on the clock · 3 hints · brass lens`,
      x + 22, y + lift + 226);
    buttons.push({ id, x, y: y + lift, w: cardW, h: cardH });
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,243,224,0.75)";
  ctx.font = `16px ${FONT_UI}`;
  const cleared = progress.stars.filter((s) => s > 0).length;
  ctx.fillText(cleared === scenes.length
    ? `All ${scenes.length} scenes cleared · total best ${totalScore.toLocaleString("en-US")} · replay to chase three stars everywhere`
    : `Pick a scene to begin (keys 1–${scenes.length}) · finds in a row build your combo · ${cleared} of ${scenes.length} scenes cleared`,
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
  const { scene, stars, score, timeLeft, wrongClicks, hintsUsed, isLast, hover, time } = state;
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
    ["Time to spare", formatTime(timeLeft)],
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
