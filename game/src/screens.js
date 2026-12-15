// screens.js — full-screen scenes for Tiny Weather's 24-scene
// edition: the Atlas (all twenty-four paintings at a glance, the
// four mode pills, Daily Hunt and Journal), the Journal (every
// difference catalogued so far, stars per scene, ten badges),
// plus the pause, win and lose overlays. Every screen registers
// its buttons so the engine can route clicks.

import {
  disc, fillRoundRect, glow, roundRectPath, sparkle, starShape,
} from "./paint-kit.js";
import { FONT_DISPLAY, FONT_UI, LAYOUT, formatTime } from "./hud.js";

const CREAM = "#fff3e0";
const GOLD = "#ffc95e";

// ---------------------------------------------------------------- Atlas
export function drawAtlas(ctx, state, buttons) {
  const {
    scenes, thumbs, progress, totalScore, starsTotal, catalogued,
    totalDifferences, badgesEarned, badgesTotal, mode, modes,
    dailyIndex, dailyDone, selection, hover, time, message,
  } = state;

  // Header: little weather logo + title, totals on the right.
  const logoX = 58, logoY = 46;
  glow(ctx, logoX, logoY, 52, GOLD, 0.55);
  disc(ctx, logoX - 10, logoY - 8, 15, GOLD);
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + time * 0.00012;
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(logoX - 10 + Math.cos(angle) * 20, logoY - 8 + Math.sin(angle) * 20);
    ctx.lineTo(logoX - 10 + Math.cos(angle) * 27, logoY - 8 + Math.sin(angle) * 27);
    ctx.stroke();
  }
  for (const [cx, cy, r] of [[logoX + 8, logoY + 8, 13], [logoX + 22, logoY + 11, 10],
    [logoX - 4, logoY + 12, 10]]) disc(ctx, cx, cy, r, "#f4f6ff");
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = CREAM;
  ctx.font = `bold 40px ${FONT_DISPLAY}`;
  ctx.fillText("Tiny Weather", 104, 38);
  ctx.fillStyle = "rgba(255,243,224,0.82)";
  ctx.font = `17px ${FONT_UI}`;
  ctx.fillText(
    "24 painted scenes · 288 hidden differences · 12 hiding in every scene",
    106, 68);
  sparkle(ctx, 336, 24 + Math.sin(time * 0.003) * 3, 8, GOLD);
  sparkle(ctx, 372, 52 + Math.cos(time * 0.0026) * 3, 6, "#7ae0c8");

  // Totals chips, top right.
  const chips = [
    [`★ ${starsTotal}/72`, "stars"],
    [`✎ ${catalogued}/${totalDifferences}`, "catalogued"],
    [`♛ ${badgesEarned}/${badgesTotal}`, "badges"],
    [`${totalScore.toLocaleString("en-US")}`, "best total"],
  ];
  let chipX = LAYOUT.width - 24;
  ctx.textAlign = "center";
  for (const [value, label] of [...chips].reverse()) {
    ctx.font = `bold 17px ${FONT_UI}`;
    const w = Math.max(86, ctx.measureText(value).width + 30);
    chipX -= w;
    fillRoundRect(ctx, chipX, 16, w, 52, 14, "rgba(20,24,64,0.78)");
    ctx.strokeStyle = "rgba(255,201,94,0.5)";
    ctx.lineWidth = 1.6;
    roundRectPath(ctx, chipX, 16, w, 52, 14);
    ctx.stroke();
    ctx.fillStyle = GOLD;
    ctx.fillText(value, chipX + w / 2, 34);
    ctx.fillStyle = "rgba(255,243,224,0.72)";
    ctx.font = `12px ${FONT_UI}`;
    ctx.fillText(label, chipX + w / 2, 54);
    chipX -= 10;
  }

  // Mode pills + Daily Hunt + Journal.
  const pillY = 88, pillH = 40;
  const pills = [
    ...Object.entries(modes).map(([id, m]) => ({
      id: `mode-${id}`, label: `${m.icon} ${m.label}`, active: mode === id,
    })),
    { id: "daily", label: `☀ Daily Hunt${dailyDone ? " ✓" : ""}`, active: false, accent: true },
    { id: "journal", label: "✎ Journal & Badges", active: false, accent: true },
  ];
  ctx.font = `bold 16.5px ${FONT_UI}`;
  const widths = pills.map((p) => ctx.measureText(p.label).width + 36);
  const totalW = widths.reduce((a, b) => a + b, 0) + (pills.length - 1) * 12;
  let pillX = (LAYOUT.width - totalW) / 2;
  pills.forEach((pill, i) => {
    const w = widths[i];
    const isHover = hover === pill.id;
    const fill = pill.active ? GOLD
      : isHover ? "rgba(64,72,150,0.95)" : "rgba(20,24,64,0.85)";
    fillRoundRect(ctx, pillX, pillY, w, pillH, 20, fill);
    ctx.strokeStyle = pill.active ? "#ffe9a3"
      : pill.accent ? "rgba(122,224,200,0.75)" : "rgba(255,201,94,0.55)";
    ctx.lineWidth = pill.active ? 2.6 : 1.8;
    roundRectPath(ctx, pillX, pillY, w, pillH, 20);
    ctx.stroke();
    ctx.fillStyle = pill.active ? "#5e3a08" : CREAM;
    ctx.textAlign = "center";
    ctx.fillText(pill.label, pillX + w / 2, pillY + pillH / 2 + 1);
    buttons.push({ id: pill.id, x: pillX, y: pillY, w, h: pillH });
    pillX += w + 12;
  });

  // Scene cards: 6 columns × 4 rows of live thumbnails.
  const cols = 6, cardW = 196, cardH = 118, gapX = 14, gapY = 10;
  const gridX = (LAYOUT.width - (cols * cardW + (cols - 1) * gapX)) / 2;
  const gridY = 142;
  scenes.forEach((scene, index) => {
    const col = index % cols, row = Math.floor(index / cols);
    const x = gridX + col * (cardW + gapX);
    const y = gridY + row * (cardH + gapY);
    const isHover = hover === `scene-${index}`;
    const isSelected = selection === index;
    const isDaily = dailyIndex === index;
    ctx.save();
    if (isHover || isSelected) glow(ctx, x + cardW / 2, y + cardH / 2, 150, scene.accent, 0.5);
    fillRoundRect(ctx, x, y, cardW, cardH, 14, "rgba(16,20,56,0.92)");
    ctx.save();
    roundRectPath(ctx, x + 5, y + 5, cardW - 10, 58, 10);
    ctx.clip();
    ctx.drawImage(thumbs[index], x + 5, y + 5, cardW - 10, 58);
    ctx.restore();
    ctx.strokeStyle = isSelected ? GOLD : isHover ? scene.accent : "rgba(255,243,224,0.28)";
    ctx.lineWidth = isSelected ? 3 : 1.8;
    roundRectPath(ctx, x, y, cardW, cardH, 14);
    ctx.stroke();
    // "12 DIFFS" badge on the thumbnail.
    ctx.font = `bold 11px ${FONT_UI}`;
    const badgeText = "12 DIFFS";
    const bw = ctx.measureText(badgeText).width + 14;
    fillRoundRect(ctx, x + cardW - bw - 9, y + 9, bw, 19, 9.5, "rgba(14,16,48,0.88)");
    ctx.fillStyle = GOLD;
    ctx.textAlign = "center";
    ctx.fillText(badgeText, x + cardW - bw / 2 - 9, y + 19);
    if (isDaily) {
      fillRoundRect(ctx, x + 9, y + 9, 62, 19, 9.5, "rgba(255,154,62,0.95)");
      ctx.fillStyle = "#4a2405";
      ctx.fillText("☀ DAILY", x + 40, y + 19);
    }
    // Number + title (shrunk to fit).
    ctx.textAlign = "left";
    ctx.fillStyle = scene.accent;
    ctx.font = `bold 13px ${FONT_UI}`;
    ctx.fillText(`${index + 1}`, x + 11, y + 78);
    ctx.fillStyle = CREAM;
    let titleSize = 15.5;
    ctx.font = `bold ${titleSize}px ${FONT_UI}`;
    while (ctx.measureText(scene.title).width > cardW - 42 && titleSize > 9.5) {
      titleSize -= 0.5;
      ctx.font = `bold ${titleSize}px ${FONT_UI}`;
    }
    ctx.fillText(scene.title, x + 30, y + 78);
    // Difficulty, stars and best.
    ctx.fillStyle = "rgba(255,243,224,0.66)";
    ctx.font = `12.5px ${FONT_UI}`;
    ctx.fillText(scene.difficulty, x + 11, y + 100);
    const stars = progress.stars[index] || 0;
    for (let s = 0; s < 3; s++) {
      starShape(ctx, x + cardW - 58 + s * 17, y + 100, 7.5,
        s < stars ? GOLD : "rgba(255,243,224,0.22)");
    }
    const best = progress.best[index] || 0;
    if (best) {
      ctx.fillStyle = "rgba(255,243,224,0.66)";
      ctx.font = `12px ${FONT_UI}`;
      ctx.textAlign = "right";
      ctx.fillText(best.toLocaleString("en-US"), x + cardW - 66, y + 100);
      ctx.textAlign = "left";
    }
    ctx.restore();
    buttons.push({ id: `scene-${index}`, x, y, w: cardW, h: cardH });
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,243,224,0.85)";
  ctx.font = `15.5px ${FONT_UI}`;
  const footer = message || (mode === "grand"
    ? "Grand Tour ready — click any scene to begin at scene 1 · one 20-minute clock for all 24"
    : `${modes[mode].desc} · click a scene to play · arrows + Enter work too`);
  ctx.fillText(footer, LAYOUT.width / 2, 688);
  ctx.fillStyle = "rgba(255,243,224,0.5)";
  ctx.font = `13px ${FONT_UI}`;
  ctx.fillText("C Classic · Z Zen · T Lightning · G Grand Tour · D Daily Hunt · J Journal",
    LAYOUT.width / 2, 710);
}

// ---------------------------------------------------------------- Journal
export function drawJournal(ctx, state, buttons) {
  const { scenes, progress, badges, catalogued, totalDifferences, starsTotal, hover } = state;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = CREAM;
  ctx.font = `bold 36px ${FONT_DISPLAY}`;
  ctx.fillText("✎  The Journal", 44, 44);
  ctx.fillStyle = "rgba(255,243,224,0.82)";
  ctx.font = `16.5px ${FONT_UI}`;
  ctx.fillText(
    `Every difference you have ever found, catalogued: ${catalogued} of ${totalDifferences}` +
    ` · ★ ${starsTotal}/72 stars · ${progress.badges.length}/${badges.length} badges`,
    46, 76);

  // Back button.
  const back = { id: "back", x: LAYOUT.width - 196, y: 24, w: 152, h: 42 };
  fillRoundRect(ctx, back.x, back.y, back.w, back.h, 21,
    hover === "back" ? "rgba(64,72,150,0.95)" : "rgba(20,24,64,0.88)");
  ctx.strokeStyle = "rgba(255,201,94,0.6)";
  ctx.lineWidth = 1.8;
  roundRectPath(ctx, back.x, back.y, back.w, back.h, 21);
  ctx.stroke();
  ctx.fillStyle = CREAM;
  ctx.font = `bold 16px ${FONT_UI}`;
  ctx.textAlign = "center";
  ctx.fillText("← Atlas", back.x + back.w / 2, back.y + back.h / 2 + 1);
  buttons.push(back);

  // Scene rows, two columns of twelve.
  const colW = 592, rowH = 33, startY = 104;
  scenes.forEach((scene, index) => {
    const col = Math.floor(index / 12), row = index % 12;
    const x = 44 + col * (colW + 24);
    const y = startY + row * rowH;
    fillRoundRect(ctx, x, y, colW, rowH - 5, 9, "rgba(16,20,56,0.82)");
    disc(ctx, x + 17, y + (rowH - 5) / 2, 6, scene.accent);
    ctx.textAlign = "left";
    ctx.fillStyle = CREAM;
    ctx.font = `bold 14.5px ${FONT_UI}`;
    ctx.fillText(`${index + 1}. ${scene.title}`, x + 32, y + (rowH - 5) / 2 + 1);
    // Catalogued pips: one per difference, twelve in a row.
    const seen = (progress.catalogued[scene.id] || []).length;
    const pipX = x + 322;
    for (let p = 0; p < 12; p++) {
      disc(ctx, pipX + p * 13.5, y + (rowH - 5) / 2, 4.6,
        p < seen ? "#7ae0c8" : "rgba(255,243,224,0.18)");
    }
    ctx.fillStyle = "rgba(255,243,224,0.75)";
    ctx.font = `13px ${FONT_UI}`;
    ctx.fillText(`${seen}/12`, pipX + 12 * 13.5 + 6, y + (rowH - 5) / 2 + 1);
    const stars = progress.stars[index] || 0;
    for (let s = 0; s < 3; s++) {
      starShape(ctx, x + colW - 52 + s * 17, y + (rowH - 5) / 2, 7.5,
        s < stars ? GOLD : "rgba(255,243,224,0.2)");
    }
  });

  // Badges strip.
  const badgeY = startY + 12 * rowH + 14;
  ctx.textAlign = "left";
  ctx.fillStyle = CREAM;
  ctx.font = `bold 19px ${FONT_UI}`;
  ctx.fillText("Badges", 44, badgeY + 4);
  const bw = 116, bh = 74, gap = 10;
  const totalW = badges.length * bw + (badges.length - 1) * gap;
  let bx = (LAYOUT.width - totalW) / 2;
  const by = badgeY + 20;
  for (const badge of badges) {
    const earned = progress.badges.includes(badge.id);
    fillRoundRect(ctx, bx, by, bw, bh, 13,
      earned ? "rgba(94,58,8,0.88)" : "rgba(16,20,56,0.8)");
    ctx.strokeStyle = earned ? GOLD : "rgba(255,243,224,0.22)";
    ctx.lineWidth = earned ? 2.2 : 1.4;
    roundRectPath(ctx, bx, by, bw, bh, 13);
    ctx.stroke();
    ctx.globalAlpha = earned ? 1 : 0.38;
    disc(ctx, bx + bw / 2, by + 24, 16, earned ? GOLD : "rgba(255,243,224,0.35)");
    ctx.fillStyle = "#5e3a08";
    ctx.font = `bold 16px ${FONT_UI}`;
    ctx.textAlign = "center";
    ctx.fillText(badge.icon, bx + bw / 2, by + 25);
    ctx.fillStyle = CREAM;
    ctx.font = `bold 12.5px ${FONT_UI}`;
    ctx.fillText(badge.name, bx + bw / 2, by + 52);
    ctx.fillStyle = "rgba(255,243,224,0.62)";
    ctx.font = `10.5px ${FONT_UI}`;
    ctx.fillText(earned ? "earned ✓" : "locked", bx + bw / 2, by + 66);
    ctx.globalAlpha = 1;
    bx += bw + gap;
  }
}

// ---------------------------------------------------------------- overlays
function overlayCard(ctx, w, h) {
  ctx.fillStyle = "rgba(10,12,40,0.62)";
  ctx.fillRect(0, 0, LAYOUT.width, LAYOUT.height);
  const x = (LAYOUT.width - w) / 2, y = (LAYOUT.height - h) / 2;
  glow(ctx, LAYOUT.width / 2, LAYOUT.height / 2, w * 0.62, GOLD, 0.35);
  fillRoundRect(ctx, x, y, w, h, 26, "rgba(22,26,70,0.97)");
  ctx.strokeStyle = "rgba(255,201,94,0.75)";
  ctx.lineWidth = 2.4;
  roundRectPath(ctx, x, y, w, h, 26);
  ctx.stroke();
  return { x, y };
}

function overlayButton(ctx, buttons, id, label, x, y, w, primary, hover) {
  fillRoundRect(ctx, x, y, w, 50, 25,
    primary ? (hover === id ? "#ffd97e" : GOLD)
      : hover === id ? "rgba(64,72,150,0.95)" : "rgba(20,24,64,0.9)");
  ctx.strokeStyle = primary ? "#ffe9a3" : "rgba(255,243,224,0.4)";
  ctx.lineWidth = 2;
  roundRectPath(ctx, x, y, w, 50, 25);
  ctx.stroke();
  ctx.fillStyle = primary ? "#5e3a08" : CREAM;
  ctx.font = `bold 18px ${FONT_UI}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + w / 2, y + 26);
  buttons.push({ id, x, y, w, h: 50 });
}

export function drawPauseOverlay(ctx, state, buttons) {
  const { x, y } = overlayCard(ctx, 460, 330);
  ctx.textAlign = "center";
  ctx.fillStyle = CREAM;
  ctx.font = `bold 38px ${FONT_DISPLAY}`;
  ctx.fillText("Paused", LAYOUT.width / 2, y + 62);
  ctx.fillStyle = "rgba(255,243,224,0.8)";
  ctx.font = `16px ${FONT_UI}`;
  ctx.fillText("The paintings are holding their breath.", LAYOUT.width / 2, y + 102);
  overlayButton(ctx, buttons, "resume", "▶  Keep hunting", x + 80, y + 132, 300, true, state.hover);
  overlayButton(ctx, buttons, "restart", "↺  Restart scene", x + 80, y + 196, 300, false, state.hover);
  overlayButton(ctx, buttons, "map", "✦  Back to the Atlas", x + 80, y + 260, 300, false, state.hover);
}

export function drawWinOverlay(ctx, state, buttons) {
  const {
    scene, stars, score, timeLeft, wrongClicks, hintsUsed, isLast,
    hover, time, mode, tour, sceneIndex, sceneCount, daily,
  } = state;
  const tourDone = mode === "grand" && isLast;
  const { x, y } = overlayCard(ctx, 560, 430);
  ctx.textAlign = "center";
  ctx.fillStyle = GOLD;
  ctx.font = `bold 15px ${FONT_UI}`;
  const eyebrow = tourDone ? "★  GRAND TOUR COMPLETE  ★"
    : mode === "grand" ? `★  GRAND TOUR · SCENE ${sceneIndex + 1} OF ${sceneCount}  ★`
    : daily ? "☀  DAILY HUNT CLEARED  ☀"
    : mode === "lightning" ? "⚡  LIGHTNING CLEAR  ⚡"
    : mode === "zen" ? "☯  ZEN CLEAR  ☯" : "✦  SCENE CLEARED  ✦";
  ctx.fillText(eyebrow, LAYOUT.width / 2, y + 42);
  ctx.fillStyle = CREAM;
  ctx.font = `bold 36px ${FONT_DISPLAY}`;
  ctx.fillText(tourDone ? "You toured all 24 scenes!" : scene.title, LAYOUT.width / 2, y + 84);
  for (let s = 0; s < 3; s++) {
    const pop = 1 + Math.max(0, Math.sin(time * 0.004 + s * 0.7)) * 0.12;
    starShape(ctx, LAYOUT.width / 2 + (s - 1) * 64, y + 140, 26 * pop,
      s < stars ? GOLD : "rgba(255,243,224,0.2)");
  }
  ctx.fillStyle = "rgba(255,243,224,0.88)";
  ctx.font = `17px ${FONT_UI}`;
  const lines = mode === "grand" && tour
    ? [
        `Scene score ${score.toLocaleString("en-US")} · tour total ${tour.totalScore.toLocaleString("en-US")}`,
        `Tour clock ${formatTime(timeLeft)} left · ${tour.foundTotal} differences found`,
        `Wrong clicks ${wrongClicks} · hints used ${hintsUsed}`,
      ]
    : [
        `Score ${score.toLocaleString("en-US")}` +
          (mode === "zen" ? " · zen, no clock" : ` · ${formatTime(timeLeft)} to spare`),
        `Wrong clicks ${wrongClicks} · hints used ${hintsUsed}`,
        `All 12 differences catalogued in the Journal ✎`,
      ];
  lines.forEach((line, i) => ctx.fillText(line, LAYOUT.width / 2, y + 196 + i * 28));
  const nextLabel = tourDone ? "✦  Back to the Atlas"
    : mode === "grand" ? `Next scene ${sceneIndex + 2} of ${sceneCount} →`
    : isLast ? "✦  Back to the Atlas" : "Next scene →";
  overlayButton(ctx, buttons, tourDone || (isLast && mode !== "grand") ? "map" : "next",
    nextLabel, x + 130, y + 292, 300, true, hover);
  overlayButton(ctx, buttons, "restart", "↺  Play again", x + 60, y + 356, 200, false, hover);
  overlayButton(ctx, buttons, "map", "✦  Atlas", x + 300, y + 356, 200, false, hover);
}

export function drawLoseOverlay(ctx, state, buttons) {
  const { scene, foundCount, total, hover, mode, tour, sceneIndex, sceneCount } = state;
  const { x, y } = overlayCard(ctx, 560, 400);
  ctx.textAlign = "center";
  ctx.fillStyle = "#ff8ab0";
  ctx.font = `bold 15px ${FONT_UI}`;
  ctx.fillText(mode === "grand" ? "★  THE TOUR CLOCK RAN OUT  ★"
    : mode === "lightning" ? "⚡  OUT OF LIGHTNING  ⚡" : "◷  TIME'S UP  ◷",
    LAYOUT.width / 2, y + 46);
  ctx.fillStyle = CREAM;
  ctx.font = `bold 34px ${FONT_DISPLAY}`;
  ctx.fillText(scene.title, LAYOUT.width / 2, y + 90);
  ctx.fillStyle = "rgba(255,243,224,0.88)";
  ctx.font = `17.5px ${FONT_UI}`;
  const lines = mode === "grand" && tour
    ? [
        `The tour reached scene ${sceneIndex + 1} of ${sceneCount}.`,
        `${tour.foundTotal + foundCount} differences found · tour score ${tour.totalScore.toLocaleString("en-US")}`,
        "The paintings will wait for the next tour.",
      ]
    : [
        `You found ${foundCount} of ${total} differences.`,
        `${total - foundCount} are still hiding in the paint.`,
        "The paintings will wait for you.",
      ];
  lines.forEach((line, i) => ctx.fillText(line, LAYOUT.width / 2, y + 142 + i * 30));
  overlayButton(ctx, buttons, "restart",
    mode === "grand" ? "↺  Tour again" : "↺  Try again",
    x + 130, y + 248, 300, true, hover);
  overlayButton(ctx, buttons, "map", "✦  Back to the Atlas", x + 130, y + 312, 300, false, hover);
}
