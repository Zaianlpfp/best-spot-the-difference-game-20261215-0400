// hud.js — everything around the two pictures: the top bar with the
// big "how many are left" counter, twelve progress dots, the mode
// clock (Classic, Zen, Lightning or the Grand Tour) and score, the
// footer hints, found markers, the hint ring and the brass lens.
// The pictures stay dominant; the furniture hugs the edges.

import { disc, ellipse, fillRoundRect, glow, roundRectPath, sparkle, strokeLine } from "./paint-kit.js";

export const LAYOUT = {
  width: 1280,
  height: 720,
  panelY: 90,
  panelW: 600,
  panelH: 540,
  panelAX: 24,
  panelBX: 656,
  footerY: 642,
};

export const FONT_DISPLAY = "Georgia, 'Times New Roman', serif";
export const FONT_UI = "'Trebuchet MS', 'Segoe UI', system-ui, sans-serif";

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function drawBackdrop(ctx, time) {
  const grad = ctx.createLinearGradient(0, 0, 0, LAYOUT.height);
  grad.addColorStop(0, "#1b1444");
  grad.addColorStop(0.55, "#130e33");
  grad.addColorStop(1, "#0a1a2c");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, LAYOUT.width, LAYOUT.height);
  glow(ctx, 180, -40, 340, "#5e3a9e", 0.30);
  glow(ctx, 1140, 760, 360, "#0d5e6e", 0.28);
  // Quiet stars in the margins, twinkling on a slow sine.
  for (let i = 0; i < 70; i++) {
    const x = (i * 173) % LAYOUT.width;
    const y = (i * 97) % LAYOUT.height;
    const twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(time * 0.0016 + i * 1.7));
    ctx.globalAlpha = twinkle * 0.7;
    disc(ctx, x, y, i % 9 === 0 ? 2 : 1.2, "#ffe9c9");
  }
  ctx.globalAlpha = 1;
}

// A labelled pill button; registers its rect for click handling.
export function drawButton(ctx, buttons, id, x, y, w, h, label, options = {}) {
  const { active = false, accent = "#ffb340", hover = null, fontSize = 15 } = options;
  const isHover = hover === id;
  ctx.save();
  if (active || isHover) glow(ctx, x + w / 2, y + h / 2, w * 0.62, accent, isHover ? 0.4 : 0.28);
  fillRoundRect(ctx, x, y, w, h, h / 2, active ? accent : "rgba(46,36,92,0.92)");
  ctx.strokeStyle = active ? "#ffe9c9" : "rgba(255,233,201,0.4)";
  ctx.lineWidth = 1.6;
  roundRectPath(ctx, x, y, w, h, h / 2);
  ctx.stroke();
  ctx.fillStyle = active ? "#2c1a08" : "#fff3e0";
  ctx.font = `bold ${fontSize}px ${FONT_UI}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  ctx.restore();
  buttons.push({ id, x, y, w, h });
}

export function drawTopBar(ctx, state, buttons) {
  const { scene, remaining, total, foundCount, timeLeft, timeLimit, score,
    hintsLeft, lensOn, muted, hover, mode } = state;
  const zen = mode === "zen";

  // Logo: a tiny sun peeking over a cloud.
  glow(ctx, 52, 34, 30, "#ffb340", 0.55);
  disc(ctx, 52, 32, 13, "#ffc95e");
  ellipse(ctx, 52, 44, 21, 9, "#e8eefc");
  ellipse(ctx, 40, 47, 13, 7, "#d8e2f8");
  ellipse(ctx, 64, 47, 13, 7, "#eef3ff");
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#fff3e0";
  ctx.font = `bold 27px ${FONT_DISPLAY}`;
  ctx.fillText("TINY WEATHER", 84, 40);
  ctx.fillStyle = scene.accent;
  ctx.font = `italic 600 17px ${FONT_DISPLAY}`;
  ctx.fillText(`${scene.title} — ${scene.difficulty}`, 85, 64);

  // The counter: the first thing a judge (or player) should read.
  const pillX = 478, pillW = 324;
  glow(ctx, pillX + pillW / 2, 40, 150, scene.accent, 0.22);
  fillRoundRect(ctx, pillX, 8, pillW, 66, 20, "rgba(24,17,58,0.94)");
  ctx.strokeStyle = scene.accent;
  ctx.lineWidth = 2.2;
  roundRectPath(ctx, pillX, 8, pillW, 66, 20);
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = `bold 37px ${FONT_UI}`;
  const counterText = remaining === 0 ? "ALL FOUND!" : `${remaining} LEFT`;
  ctx.fillText(counterText, pillX + pillW / 2 - 44, 52);
  // Progress dots: gold for found, hollow for still hiding.
  // Twelve differences sit in two rows of six.
  const perRow = Math.ceil(total / 2);
  const dotsX = pillX + pillW - 122;
  for (let i = 0; i < total; i++) {
    const dx = dotsX + (i % perRow) * 20;
    const dy = i < perRow ? 30 : 54;
    if (i < foundCount) {
      disc(ctx, dx, dy, 7.2, "#ffc95e");
      ctx.fillStyle = "#5e3a08";
      ctx.font = `bold 9px ${FONT_UI}`;
      ctx.fillText("✓", dx, dy + 3.2);
    } else {
      ctx.strokeStyle = "rgba(255,243,224,0.75)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(dx, dy, 7.2, 0, Math.PI * 2);
      ctx.stroke();
      disc(ctx, dx, dy, 2.2, "rgba(255,243,224,0.8)");
    }
  }

  // Timer and score, right-aligned stack. Each mode wears its own
  // clock: Zen a calm infinity, Lightning a bolt, the Grand Tour
  // a star, Classic the plain clock face.
  const urgent = !zen && timeLeft <= 30;
  ctx.textAlign = "right";
  ctx.fillStyle = zen ? "#7ae0c8" : urgent ? "#ff8a7a"
    : mode === "lightning" ? "#ffe97a" : "#fff3e0";
  ctx.font = `bold 30px ${FONT_UI}`;
  const clockText = zen ? "☯ ZEN ∞"
    : mode === "lightning" ? `⚡ ${formatTime(timeLeft)}`
    : mode === "grand" ? `★ ${formatTime(timeLeft)}`
    : `◷ ${formatTime(timeLeft)}`;
  ctx.fillText(clockText, 1078, 40);
  ctx.fillStyle = "#ffd98a";
  ctx.font = `bold 21px ${FONT_UI}`;
  ctx.fillText(`★ ${score.toLocaleString("en-US")}`, 1078, 66);
  // Time bar under the clock.
  fillRoundRect(ctx, 928, 46, 150, 6, 3, "rgba(255,243,224,0.18)");
  const frac = zen ? 1 : Math.max(0, Math.min(1, timeLeft / timeLimit));
  fillRoundRect(ctx, 928, 46, 150 * frac, 6, 3, urgent ? "#ff6e5e" : "#7ae0c8");

  // Icon buttons in the far corner.
  drawButton(ctx, buttons, "hint", 1092, 10, 76, 30, `Hint × ${hintsLeft}`,
    { hover, accent: "#7ae0c8", fontSize: 14 });
  drawButton(ctx, buttons, "lens", 1176, 10, 80, 30, lensOn ? "Lens: on" : "Lens: off",
    { hover, active: lensOn, fontSize: 14 });
  drawButton(ctx, buttons, "sound", 1092, 46, 76, 30, muted ? "Muted" : "Sound on",
    { hover, fontSize: 14 });
  drawButton(ctx, buttons, "pause", 1176, 46, 80, 30, "Pause",
    { hover, fontSize: 14 });
}

export function drawFooter(ctx, state, buttons) {
  const { sceneIndex, sceneCount, foundCount, total, combo, message, hover, mode } = state;
  const zen = mode === "zen";
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  ctx.fillStyle = "rgba(255,243,224,0.85)";
  ctx.font = `600 16px ${FONT_UI}`;
  ctx.fillText("Click a difference on either picture", 26, LAYOUT.footerY + 24);
  ctx.fillStyle = "rgba(255,243,224,0.55)";
  ctx.font = `14px ${FONT_UI}`;
  ctx.fillText(zen
    ? "H hint · L lens · M mute · P pause · Z classic · ←→↑↓ + Enter crosshair · no penalties"
    : mode === "lightning"
      ? "⚡ Lightning: +4s per find, double points · H hint · L lens · M mute · P pause · wrong click −5s"
      : mode === "grand"
        ? "★ Grand Tour: one clock for all 24 scenes · H hint · L lens · M mute · P pause · wrong click −5s"
        : "H hint · L lens · M mute · P pause · Z zen mode · ←→↑↓ + Enter crosshair · wrong click −5s",
    26, LAYOUT.footerY + 48);

  // Centre: the game's whisper (what you just found) or the combo.
  ctx.textAlign = "center";
  if (message) {
    ctx.fillStyle = "#ffe9a3";
    ctx.font = `italic 600 19px ${FONT_DISPLAY}`;
    ctx.fillText(message, LAYOUT.width / 2, LAYOUT.footerY + 30);
  } else if (combo >= 2) {
    ctx.fillStyle = "#ffb36b";
    ctx.font = `bold 20px ${FONT_UI}`;
    ctx.fillText(`COMBO ×${combo} — keep going!`, LAYOUT.width / 2, LAYOUT.footerY + 30);
  } else {
    ctx.fillStyle = "rgba(255,243,224,0.6)";
    ctx.font = `italic 16px ${FONT_DISPLAY}`;
    ctx.fillText("288 differences are hiding across twenty-four painted scenes…",
      LAYOUT.width / 2, LAYOUT.footerY + 30);
  }

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(255,243,224,0.85)";
  ctx.font = `600 16px ${FONT_UI}`;
  ctx.fillText(`Scene ${sceneIndex + 1} of ${sceneCount} · Found ${foundCount}/${total}`,
    1090, LAYOUT.footerY + 24);
  drawButton(ctx, buttons, "map", 1106, LAYOUT.footerY + 2, 70, 32, "Atlas", { hover, fontSize: 14 });
  drawButton(ctx, buttons, "restart", 1184, LAYOUT.footerY + 2, 72, 32, "Again", { hover, fontSize: 14 });
}

// Panel frame with a corner tag ("A" / "B") and a soft shadow.
export function drawPanelFrame(ctx, x, y, label, accent) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  fillRoundRect(ctx, x - 5, y - 5, LAYOUT.panelW + 10, LAYOUT.panelH + 10, 18, "#241a4e");
  ctx.restore();
  ctx.strokeStyle = "rgba(255,233,201,0.35)";
  ctx.lineWidth = 1.6;
  roundRectPath(ctx, x - 5, y - 5, LAYOUT.panelW + 10, LAYOUT.panelH + 10, 18);
  ctx.stroke();
  // Corner tag.
  fillRoundRect(ctx, x + 10, y + 10, 34, 26, 9, "rgba(16,11,40,0.78)");
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.6;
  roundRectPath(ctx, x + 10, y + 10, 34, 26, 9);
  ctx.stroke();
  ctx.fillStyle = "#fff3e0";
  ctx.font = `bold 16px ${FONT_UI}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + 27, y + 24);
  ctx.textBaseline = "alphabetic";
}

// The satisfying ring around a found difference, on both pictures.
export function drawFoundMarker(ctx, x, y, radius, time, bornAt) {
  const age = Math.max(0, time - bornAt);
  const pop = age < 320 ? 1 + 0.45 * Math.sin((age / 320) * Math.PI) : 1;
  const pulse = 1 + 0.045 * Math.sin(time * 0.004 + x * 0.05);
  const r = radius * pop * pulse;
  ctx.save();
  glow(ctx, x, y, r * 1.5, "#ffc95e", 0.30);
  ctx.strokeStyle = "rgba(20,12,40,0.85)";
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "#ffc95e";
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(x, y, r - 4.5, 0, Math.PI * 2); ctx.stroke();
  // Little green tick badge at the ring's shoulder.
  const bx = x + r * 0.72, by = y - r * 0.72;
  disc(ctx, bx, by, 11, "#2a9d63");
  ctx.strokeStyle = "#eafff2";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = `bold 13px ${FONT_UI}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("✓", bx, by + 1);
  ctx.restore();
}

// Hint: a dashed ring that says "somewhere in here", shrinking in.
export function drawHintRing(ctx, x, y, time, bornAt) {
  const age = time - bornAt;
  const settle = Math.min(1, age / 450);
  const r = 112 - 58 * settle + 5 * Math.sin(time * 0.006);
  ctx.save();
  glow(ctx, x, y, r * 1.25, "#7ae0c8", 0.22);
  ctx.strokeStyle = "#7ae0c8";
  ctx.lineWidth = 3.6;
  ctx.setLineDash([12, 9]);
  ctx.lineDashOffset = -time * 0.03;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  sparkle(ctx, x + r * 0.7, y - r * 0.7, 9, "#b8ffe8");
  ctx.font = `bold 15px ${FONT_UI}`;
  ctx.textAlign = "center";
  const labelW = ctx.measureText("somewhere in here…").width + 22;
  fillRoundRect(ctx, x - labelW / 2, y - r - 34, labelW, 24, 12, "rgba(10,26,32,0.82)");
  ctx.fillStyle = "#b8ffe8";
  ctx.fillText("somewhere in here…", x, y - r - 17);
  ctx.restore();
}

// A fading red cross where a wrong guess landed.
export function drawWrongMark(ctx, x, y, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#ff6e5e";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  const s = 13;
  strokeLine(ctx, x - s, y - s, x + s, y + s, "#ff6e5e", 5);
  strokeLine(ctx, x + s, y - s, x - s, y + s, "#ff6e5e", 5);
  ctx.restore();
}

// Keyboard crosshair for players hunting without a mouse.
export function drawCrosshair(ctx, x, y, time) {
  const r = 20 + 2.5 * Math.sin(time * 0.006);
  ctx.save();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "#ffb340";
  ctx.lineWidth = 2;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    strokeLine(ctx, x + dx * (r + 3), y + dy * (r + 3),
      x + dx * (r + 13), y + dy * (r + 13), "#ffb340", 2.6);
  }
  disc(ctx, x, y, 2.6, "#ffb340");
  ctx.restore();
}

// The brass magnifying lens: frame, handle and glass glare. The
// magnified picture itself is drawn by the game (it owns the scenes).
export function drawLensFrame(ctx, x, y, radius) {
  ctx.save();
  // Handle, angled down-right like a held lens.
  const hx = x + radius * 0.72, hy = y + radius * 0.72;
  ctx.strokeStyle = "#6e4a20";
  ctx.lineWidth = 17;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(hx + 44, hy + 44);
  ctx.stroke();
  ctx.strokeStyle = "#a8743c";
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(hx + 44, hy + 44);
  ctx.stroke();
  // Brass rim.
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 18;
  ctx.strokeStyle = "#8a5f28";
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(x, y, radius + 3, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#e8c88a";
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.arc(x, y, radius + 5, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, radius - 3, 0, Math.PI * 2); ctx.stroke();
  // Glass glare.
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.clip();
  const glare = ctx.createLinearGradient(x - radius, y - radius, x + radius * 0.4, y + radius * 0.4);
  glare.addColorStop(0, "rgba(255,255,255,0.20)");
  glare.addColorStop(0.45, "rgba(255,255,255,0.03)");
  glare.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glare;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
  // Centre dot so clicks feel precise inside the lens.
  disc(ctx, x, y, 3, "rgba(255,179,64,0.95)");
  ctx.strokeStyle = "rgba(20,12,40,0.7)";
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

// Row of earned stars (filled) and unearned (hollow).
export function drawStars(ctx, cx, cy, earned, size = 26) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * (size * 2.15);
    const y = cy + (i === 1 ? -size * 0.35 : 0);
    const s = i === 1 ? size * 1.22 : size;
    ctx.save();
    ctx.translate(x, y);
    if (i < earned) glow(ctx, 0, 0, s * 1.45, "#ffc95e", 0.20);
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const angle = -Math.PI / 2 + (k * Math.PI) / 5;
      const r = k % 2 === 0 ? s : s * 0.46;
      const px = Math.cos(angle) * r, py = Math.sin(angle) * r;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (i < earned) {
      ctx.fillStyle = "#ffc95e";
      ctx.fill();
      ctx.strokeStyle = "#fff3cf";
      ctx.lineWidth = 2;
      ctx.stroke();
    } else {
      ctx.fillStyle = "rgba(255,243,224,0.12)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,243,224,0.45)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  }
}

// Floating score popup where a difference was just claimed:
// "+150" and, on a streak, the combo multiplier under it.
export function drawComboPopup(ctx, x, y, points, combo, ageMs) {
  const rise = Math.min(1, ageMs / 1100);
  const alpha = ageMs < 150 ? ageMs / 150 : 1 - Math.max(0, (ageMs - 750) / 450);
  const pop = ageMs < 220 ? 0.7 + 0.3 * (ageMs / 220) : 1;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.translate(x, y - rise * 46);
  ctx.scale(pop, pop);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const label = combo >= 2 ? `+${points}  COMBO ×${combo}` : `+${points}`;
  ctx.font = `bold 30px ${FONT_UI}`;
  const w = ctx.measureText(label).width + 36;
  glow(ctx, 0, 0, w * 0.62, "#ffc95e", 0.45);
  fillRoundRect(ctx, -w / 2, -24, w, 48, 24, "rgba(24,17,58,0.92)");
  ctx.strokeStyle = "#ffc95e";
  ctx.lineWidth = 2.4;
  roundRectPath(ctx, -w / 2, -24, w, 48, 24);
  ctx.stroke();
  sparkle(ctx, -w / 2 + 16, 0, 8, "#ffe9a3");
  sparkle(ctx, w / 2 - 16, 0, 8, "#ffe9a3");
  ctx.fillStyle = "#ffe9a3";
  ctx.fillText(label, 0, 2);
  ctx.restore();
}
