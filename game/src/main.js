// main.js — Tiny Weather game engine.
// Two painted twins side by side; click a difference on either one.
// Twelve scenes, ten finds clear each scene — 120 differences in all.
// Combos reward a hot streak, wrong clicks cost five seconds, three
// hints ring the neighbourhood of a hiding difference, and a brass
// lens magnifies wherever the mouse roams. Zen mode (Z) drops the
// clock and every penalty for a slow, cosy hunt.

import { SCENES, differenceAt } from "./scenes.js";
import { TinyWeatherAudio } from "./audio.js";
import {
  LAYOUT, drawBackdrop, drawComboPopup, drawCrosshair, drawFooter,
  drawFoundMarker, drawHintRing, drawLensFrame, drawPanelFrame,
  drawTopBar, drawWrongMark,
} from "./hud.js";
import { drawLoseOverlay, drawPauseOverlay, drawSceneMap, drawWinOverlay } from "./screens.js";
import { disc, roundRectPath, sparkle } from "./paint-kit.js";

const STAGE_W = 600;
const STAGE_H = 540;
const LENS_RADIUS = 92;
const LENS_ZOOM = 2.1;
const WRONG_TIME_PENALTY = 5;

class TinyWeatherGame {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.audio = new TinyWeatherAudio();
    this.screen = "map";           // map | playing | paused | won | lost
    this.sceneIndex = 0;
    this.buttons = [];
    this.hover = null;
    this.mouse = { x: -999, y: -999, inside: false };
    this.crosshair = { panel: "A", x: 300, y: 270, visible: false };
    this.lensOn = true;
    this.muted = false;
    this.zen = false;              // no clock, no penalties
    this.animTime = 0;
    this.lastFrame = null;
    this.frozen = false;           // screenshot states hold the clock
    this.progress = loadProgress();
    this.sceneImages = SCENES.map((scene) => ({
      A: paintSceneCanvas(scene, "A"),
      B: paintSceneCanvas(scene, "B"),
    }));
    this.resetSceneState();
    this.bindInput();
    this.applyScreenshotState(new URLSearchParams(window.location.search).get("shot"));
    document.body.dataset.ready = "true";
    requestAnimationFrame((t) => this.frame(t));
  }

  get scene() { return SCENES[this.sceneIndex]; }
  get foundCount() { return this.found.size; }
  get remaining() { return this.scene.differences.length - this.found.size; }

  resetSceneState() {
    this.found = new Map();        // difference id -> time found
    this.score = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.wrongClicks = 0;
    this.hintsLeft = 3;
    this.hintsUsed = 0;
    this.hintTarget = null;        // { diff, bornAt }
    this.timeLeft = this.scene.timeLimit;
    this.message = null;
    this.messageUntil = 0;
    this.wrongMarks = [];          // { panel, x, y, bornAt }
    this.particles = [];           // sparkle bursts on a find
    this.popups = [];              // floating "+points COMBO" badges
    this.shakeUntil = 0;
    this.winAt = 0;
    this.starsEarned = 0;
    this.lastTickSecond = -1;
  }

  startScene(index) {
    this.sceneIndex = index;
    this.resetSceneState();
    this.screen = "playing";
    this.crosshair.visible = false;
    this.audio.unlock();
    this.audio.startMusic();
    this.say(`${this.scene.title} — ${this.scene.differences.length} differences are hiding.`);
  }

  say(message, seconds = 3.2) {
    this.message = message;
    this.messageUntil = this.animTime + seconds * 1000;
  }

  // ---- core guess -------------------------------------------------
  guessAt(panel, stageX, stageY) {
    if (this.screen !== "playing" || this.winAt) return "ignored";
    const diff = differenceAt(this.scene, new Set(this.found.keys()), stageX, stageY);
    if (diff) {
      this.found.set(diff.id, this.animTime);
      this.combo += 1;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      const points = 100 + (this.combo - 1) * 25;
      this.score += points;
      if (this.hintTarget && this.hintTarget.diff.id === diff.id) this.hintTarget = null;
      this.burst(diff.x, diff.y);
      this.popups.push({
        x: LAYOUT.width / 2, y: LAYOUT.panelY + 42,
        points, combo: this.combo, bornAt: this.animTime,
      });
      this.audio.found(this.combo);
      this.say(this.remaining === 0
        ? "That was the last one!"
        : `${diff.label}  +${points}`);
      if (this.remaining === 0) this.scheduleWin();
      return "found";
    }
    // Clicking an already-found ring is free; anything else costs time.
    const already = this.scene.differences.some((d) =>
      this.found.has(d.id) && Math.hypot(stageX - d.x, stageY - d.y) <= d.r);
    if (already) return "already";
    this.wrongClicks += 1;
    this.combo = 0;
    if (!this.zen) {
      this.timeLeft = Math.max(0, this.timeLeft - WRONG_TIME_PENALTY);
      this.score = Math.max(0, this.score - 25);
    }
    this.wrongMarks.push({ panel, x: stageX, y: stageY, bornAt: this.animTime });
    this.shakeUntil = this.animTime + 320;
    this.audio.wrong();
    this.say(this.zen
      ? "Not there — zen mode, no penalty."
      : `Not there — minus ${WRONG_TIME_PENALTY} seconds.`, 1.8);
    if (this.timeLeft <= 0) this.lose();
    return "wrong";
  }

  burst(stageX, stageY) {
    for (const panelX of [LAYOUT.panelAX, LAYOUT.panelBX]) {
      for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI * 2 + Math.random() * 0.4;
        const speed = 40 + Math.random() * 110;
        this.particles.push({
          x: panelX + stageX, y: LAYOUT.panelY + stageY,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 34,
          bornAt: this.animTime, life: 620 + Math.random() * 380,
          colour: ["#ffc95e", "#7ae0c8", "#ff8ab0", "#fff3cf"][i % 4],
        });
      }
    }
  }

  useHint() {
    if (this.screen !== "playing" || this.hintsLeft <= 0 || this.remaining === 0) return;
    const hiding = this.scene.differences.filter((d) => !this.found.has(d.id));
    const diff = hiding[Math.floor(Math.random() * hiding.length)];
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score - 30);
    this.hintTarget = { diff, bornAt: this.animTime };
    this.audio.hint();
    this.say("A hint rings the neighbourhood…", 2.4);
  }

  scheduleWin() {
    this.winAt = this.animTime + 950;
    if (!this.zen) this.score += Math.round(this.timeLeft) * 5;  // daylight bonus
    const slips = this.wrongClicks + this.hintsUsed * 2;
    this.starsEarned = slips <= 3 ? 3 : slips <= 7 ? 2 : 1;
    const i = this.sceneIndex;
    this.progress.stars[i] = Math.max(this.progress.stars[i] || 0, this.starsEarned);
    this.progress.best[i] = Math.max(this.progress.best[i] || 0, this.score);
    saveProgress(this.progress);
  }

  lose() {
    this.screen = "lost";
    this.audio.stopMusic();
    this.audio.lose();
  }

  togglePause() {
    if (this.screen === "playing") {
      this.screen = "paused";
      this.audio.stopMusic();
    } else if (this.screen === "paused") {
      this.screen = "playing";
      this.audio.unlock();
      this.audio.startMusic();
    }
  }

  toggleZen() {
    this.zen = !this.zen;
    this.audio.unlock();
    this.say(this.zen
      ? "Zen mode on — no clock, no penalties."
      : "Zen mode off — the clock is ticking.", 2.6);
  }

  toggleMute() {
    this.muted = !this.muted;
    this.audio.unlock();
    this.audio.setMuted(this.muted);
  }

  goToMap() {
    this.screen = "map";
    this.audio.stopMusic();
  }

  // ---- input ------------------------------------------------------
  bindInput() {
    const toStage = (event) => {
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: ((event.clientX - rect.left) / rect.width) * LAYOUT.width,
        y: ((event.clientY - rect.top) / rect.height) * LAYOUT.height,
      };
    };
    this.canvas.addEventListener("pointermove", (event) => {
      const point = toStage(event);
      this.mouse = { ...point, inside: true };
      const hit = this.buttons.find((b) =>
        point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h);
      this.hover = hit ? hit.id : null;
      this.canvas.style.cursor = hit ? "pointer" : "crosshair";
    });
    this.canvas.addEventListener("pointerleave", () => {
      this.mouse.inside = false;
      this.hover = null;
    });
    this.canvas.addEventListener("pointerdown", (event) => {
      this.canvas.focus();
      this.audio.unlock();
      const point = toStage(event);
      this.mouse = { ...point, inside: true };
      this.handleClick(point.x, point.y);
    });
    this.canvas.addEventListener("keydown", (event) => this.handleKey(event));
  }

  handleClick(x, y) {
    const button = [...this.buttons].reverse().find((b) =>
      x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
    if (button) {
      this.pressButton(button.id);
      return;
    }
    if (this.screen !== "playing") return;
    for (const [panel, panelX] of [["A", LAYOUT.panelAX], ["B", LAYOUT.panelBX]]) {
      if (x >= panelX && x <= panelX + LAYOUT.panelW &&
          y >= LAYOUT.panelY && y <= LAYOUT.panelY + LAYOUT.panelH) {
        this.crosshair.visible = false;
        this.guessAt(panel, x - panelX, y - LAYOUT.panelY);
        return;
      }
    }
  }

  pressButton(id) {
    this.audio.click();
    if (id.startsWith("scene-")) this.startScene(Number(id.slice(6)));
    else if (id === "hint") this.useHint();
    else if (id === "lens") this.lensOn = !this.lensOn;
    else if (id === "sound") this.toggleMute();
    else if (id === "pause") this.togglePause();
    else if (id === "resume") this.togglePause();
    else if (id === "restart") this.startScene(this.sceneIndex);
    else if (id === "map") this.goToMap();
    else if (id === "next") this.startScene(Math.min(this.sceneIndex + 1, SCENES.length - 1));
    else if (id === "zen") this.toggleZen();
  }

  handleKey(event) {
    const key = event.key.toLowerCase();
    this.audio.unlock();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "tab"].includes(key)) {
      event.preventDefault();
    }
    if (key === "z") { this.toggleZen(); return; }
    if (this.screen === "map") {
      // Keys 1-9 pick scenes 1-9; 0, - and = pick 10, 11 and 12.
      const index = key === "0" ? 9 : key === "-" ? 10 : key === "=" ? 11
        : Number(key) - 1;
      if (index >= 0 && index < SCENES.length) this.startScene(index);
      return;
    }
    if (key === "h") this.useHint();
    else if (key === "l") this.lensOn = !this.lensOn;
    else if (key === "m") this.toggleMute();
    else if (key === "p" || key === "escape") this.togglePause();
    else if (key === "r" && this.screen !== "playing") this.startScene(this.sceneIndex);
    else if (key === "tab") {
      this.crosshair.panel = this.crosshair.panel === "A" ? "B" : "A";
      this.crosshair.visible = true;
    } else if (key.startsWith("arrow")) {
      const step = event.shiftKey ? 4 : 16;
      this.crosshair.visible = true;
      if (key === "arrowleft") this.crosshair.x -= step;
      if (key === "arrowright") this.crosshair.x += step;
      if (key === "arrowup") this.crosshair.y -= step;
      if (key === "arrowdown") this.crosshair.y += step;
      this.crosshair.x = Math.max(8, Math.min(STAGE_W - 8, this.crosshair.x));
      this.crosshair.y = Math.max(8, Math.min(STAGE_H - 8, this.crosshair.y));
    } else if ((key === "enter" || key === " ") && this.crosshair.visible) {
      this.guessAt(this.crosshair.panel, this.crosshair.x, this.crosshair.y);
    }
  }

  // ---- screenshot states ------------------------------------------
  // ?shot=1..4 stages the exact mid-game moments the maker captured:
  // real game state (found rings, counter, lens, hint, map), clock held.
  applyScreenshotState(shot) {
    if (!shot) return;
    this.frozen = true;
    this.animTime = 2400;
    const stage = (sceneIndex, foundIds, fields) => {
      this.sceneIndex = sceneIndex;
      this.resetSceneState();
      this.screen = "playing";
      for (const id of foundIds) this.found.set(id, this.animTime - 1600);
      Object.assign(this, fields);
    };
    if (shot === "1") {
      // Cover: the balloon festival mid-hunt, four found, six hiding.
      stage(6, ["hero-stripe", "teal-balloon", "coral-balloon", "tent"], {
        score: 1850, combo: 4, timeLeft: 176, hintsLeft: 3,
      });
      this.popups = [{ x: LAYOUT.width / 2, y: LAYOUT.panelY + 42,
        points: 175, combo: 4, bornAt: this.animTime - 350 }];
      this.say("The great balloon's stripe turned teal  +175", 60);
    } else if (shot === "2") {
      // The brass lens over the desert caravan.
      stage(7, ["moon", "tent-flag", "lantern"], {
        score: 1620, combo: 3, timeLeft: 158, hintsLeft: 2, hintsUsed: 1,
      });
      this.mouse = { x: LAYOUT.panelAX + 336, y: LAYOUT.panelY + 414, inside: true };
      this.say("The camp lantern turned rose  +150", 60);
    } else if (shot === "3") {
      // Autumn camp: a hint ring plus a combo popup.
      stage(11, ["lantern", "tent-flag", "pumpkin"], {
        score: 1740, combo: 3, timeLeft: 141, hintsLeft: 2, hintsUsed: 1,
      });
      const diff = this.scene.differences.find((d) => d.id === "fox-scarf");
      this.hintTarget = { diff, bornAt: this.animTime - 900 };
      this.popups = [{ x: LAYOUT.width / 2, y: LAYOUT.panelY + 42,
        points: 150, combo: 3, bornAt: this.animTime - 350 }];
      this.say("A hint rings the neighbourhood…", 60);
    } else if (shot === "4") {
      this.screen = "map";
      this.zen = true;
      this.progress = {
        stars: [3, 2, 3, 2, 3, 2, 3, 0, 0, 0, 0, 0],
        best: [2210, 1980, 2340, 1870, 2120, 1950, 2280, 0, 0, 0, 0, 0],
      };
    } else if (shot.startsWith("scene-")) {
      // Any scene staged mid-hunt (used to proof every painting).
      const index = Math.max(0, Math.min(SCENES.length - 1, Number(shot.slice(6)) - 1));
      const ids = SCENES[index].differences.slice(0, 3).map((d) => d.id);
      stage(index, ids, { score: 1250, combo: 3, timeLeft: 167, hintsLeft: 3 });
      this.say(`${SCENES[index].title} — ten differences are hiding.`, 60);
    }
  }

  // ---- frame ------------------------------------------------------
  frame(now) {
    if (this.lastFrame === null) this.lastFrame = now;
    const dt = Math.min(100, now - this.lastFrame);
    this.lastFrame = now;
    if (!this.frozen) {
      this.animTime += dt;
      this.update(dt / 1000);
    }
    this.draw();
    requestAnimationFrame((t) => this.frame(t));
  }

  update(dtSeconds) {
    if (this.screen === "playing" && !this.winAt && !this.zen) {
      this.timeLeft -= dtSeconds;
      const whole = Math.ceil(this.timeLeft);
      if (whole <= 10 && whole > 0 && whole !== this.lastTickSecond) {
        this.lastTickSecond = whole;
        this.audio.tick();
      }
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.lose();
      }
    }
    if (this.winAt && this.animTime >= this.winAt) {
      this.winAt = 0;
      this.screen = "won";
      this.audio.stopMusic();
      this.audio.win();
    }
    if (this.hintTarget && this.animTime - this.hintTarget.bornAt > 5200) {
      this.hintTarget = null;
    }
    this.wrongMarks = this.wrongMarks.filter((m) => this.animTime - m.bornAt < 900);
    this.particles = this.particles.filter((p) => this.animTime - p.bornAt < p.life);
    this.popups = this.popups.filter((p) => this.animTime - p.bornAt < 1250);
    if (this.message && this.animTime > this.messageUntil) this.message = null;
  }

  draw() {
    const ctx = this.ctx;
    this.buttons = [];
    drawBackdrop(ctx, this.animTime);
    if (this.screen === "map") {
      drawSceneMap(ctx, {
        scenes: SCENES,
        thumbs: this.sceneImages.map((pair) => pair.A),
        progress: this.progress,
        totalScore: this.progress.best.reduce((a, b) => a + (b || 0), 0),
        hover: this.hover,
        time: this.animTime,
        zen: this.zen,
      }, this.buttons);
      return;
    }
    this.drawPlayfield(ctx);
    if (this.screen === "paused") {
      drawPauseOverlay(ctx, { hover: this.hover }, this.buttons);
    } else if (this.screen === "won") {
      drawWinOverlay(ctx, {
        scene: this.scene, stars: this.starsEarned, score: this.score,
        timeLeft: this.timeLeft, wrongClicks: this.wrongClicks,
        hintsUsed: this.hintsUsed, isLast: this.sceneIndex === SCENES.length - 1,
        hover: this.hover, time: this.animTime, zen: this.zen,
      }, this.buttons);
    } else if (this.screen === "lost") {
      drawLoseOverlay(ctx, {
        scene: this.scene, foundCount: this.foundCount,
        total: this.scene.differences.length, hover: this.hover,
      }, this.buttons);
    }
  }

  drawPlayfield(ctx) {
    const shake = this.animTime < this.shakeUntil
      ? Math.sin(this.animTime * 0.09) * 5 : 0;
    drawTopBar(ctx, {
      scene: this.scene, remaining: this.remaining,
      total: this.scene.differences.length, foundCount: this.foundCount,
      timeLeft: this.timeLeft, timeLimit: this.scene.timeLimit,
      score: this.score, hintsLeft: this.hintsLeft, lensOn: this.lensOn,
      muted: this.muted, hover: this.hover, zen: this.zen,
    }, this.buttons);

    ctx.save();
    ctx.translate(shake, 0);
    for (const [panel, panelX] of [["A", LAYOUT.panelAX], ["B", LAYOUT.panelBX]]) {
      drawPanelFrame(ctx, panelX, LAYOUT.panelY, panel, this.scene.accent);
      ctx.save();
      roundRectPath(ctx, panelX, LAYOUT.panelY, LAYOUT.panelW, LAYOUT.panelH, 13);
      ctx.clip();
      ctx.drawImage(this.sceneImages[this.sceneIndex][panel],
        panelX, LAYOUT.panelY, LAYOUT.panelW, LAYOUT.panelH);
      for (const diff of this.scene.differences) {
        if (this.found.has(diff.id)) {
          drawFoundMarker(ctx, panelX + diff.x, LAYOUT.panelY + diff.y,
            diff.r * 0.82, this.animTime, this.found.get(diff.id));
        }
      }
      if (this.hintTarget) {
        drawHintRing(ctx, panelX + this.hintTarget.diff.x,
          LAYOUT.panelY + this.hintTarget.diff.y, this.animTime, this.hintTarget.bornAt);
      }
      for (const mark of this.wrongMarks) {
        if (mark.panel === panel) {
          drawWrongMark(ctx, panelX + mark.x, LAYOUT.panelY + mark.y,
            1 - (this.animTime - mark.bornAt) / 900);
        }
      }
      if (this.crosshair.visible && this.crosshair.panel === panel) {
        drawCrosshair(ctx, panelX + this.crosshair.x,
          LAYOUT.panelY + this.crosshair.y, this.animTime);
      }
      ctx.restore();
    }
    ctx.restore();

    this.drawParticles(ctx);
    for (const popup of this.popups) {
      drawComboPopup(ctx, popup.x, popup.y, popup.points, popup.combo,
        this.animTime - popup.bornAt);
    }
    if (this.screen === "playing") this.drawLens(ctx);
    drawFooter(ctx, {
      sceneIndex: this.sceneIndex, sceneCount: SCENES.length,
      foundCount: this.foundCount, total: this.scene.differences.length,
      combo: this.combo, message: this.message, hover: this.hover,
      zen: this.zen,
    }, this.buttons);
  }

  drawParticles(ctx) {
    for (const p of this.particles) {
      const age = (this.animTime - p.bornAt) / 1000;
      const lifeFrac = 1 - (this.animTime - p.bornAt) / p.life;
      const x = p.x + p.vx * age;
      const y = p.y + p.vy * age + 130 * age * age;
      ctx.globalAlpha = Math.max(0, lifeFrac);
      sparkle(ctx, x, y, 5 + 4 * lifeFrac, p.colour);
      disc(ctx, x, y, 1.8, "#ffffff");
    }
    ctx.globalAlpha = 1;
  }

  drawLens(ctx) {
    if (!this.lensOn || !this.mouse.inside || this.crosshair.visible) return;
    const { x, y } = this.mouse;
    let panel = null, panelX = 0;
    for (const [name, px] of [["A", LAYOUT.panelAX], ["B", LAYOUT.panelBX]]) {
      if (x >= px && x <= px + LAYOUT.panelW &&
          y >= LAYOUT.panelY && y <= LAYOUT.panelY + LAYOUT.panelH) {
        panel = name; panelX = px;
      }
    }
    if (!panel) return;
    const stageX = x - panelX, stageY = y - LAYOUT.panelY;
    const image = this.sceneImages[this.sceneIndex][panel];
    const sourceSize = (LENS_RADIUS * 2 / LENS_ZOOM) * 2;  // image is 2x
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, LENS_RADIUS, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "#101736";
    ctx.fillRect(x - LENS_RADIUS, y - LENS_RADIUS, LENS_RADIUS * 2, LENS_RADIUS * 2);
    ctx.drawImage(image,
      stageX * 2 - sourceSize / 2, stageY * 2 - sourceSize / 2,
      sourceSize, sourceSize,
      x - LENS_RADIUS, y - LENS_RADIUS, LENS_RADIUS * 2, LENS_RADIUS * 2);
    for (const diff of this.scene.differences) {
      if (!this.found.has(diff.id)) continue;
      const lx = x + (diff.x - stageX) * LENS_ZOOM;
      const ly = y + (diff.y - stageY) * LENS_ZOOM;
      if (Math.hypot(lx - x, ly - y) < LENS_RADIUS + 40) {
        drawFoundMarker(ctx, lx, ly, diff.r * 0.82 * LENS_ZOOM,
          this.animTime, this.found.get(diff.id));
      }
    }
    ctx.restore();
    drawLensFrame(ctx, x, y, LENS_RADIUS);
  }
}

// Paint a scene twin once, at double resolution for the lens.
function paintSceneCanvas(scene, variant) {
  const canvas = document.createElement("canvas");
  canvas.width = STAGE_W * 2;
  canvas.height = STAGE_H * 2;
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  scene.paint(ctx, variant);
  return canvas;
}

function loadProgress() {
  const blank = () => ({
    stars: Array(SCENES.length).fill(0),
    best: Array(SCENES.length).fill(0),
  });
  try {
    const raw = window.localStorage.getItem("tiny-weather-progress-v2");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.stars) && Array.isArray(parsed.best)) {
        const progress = blank();
        parsed.stars.forEach((v, i) => { if (i < SCENES.length) progress.stars[i] = v || 0; });
        parsed.best.forEach((v, i) => { if (i < SCENES.length) progress.best[i] = v || 0; });
        return progress;
      }
    }
  } catch { /* private mode: progress simply will not persist */ }
  return blank();
}

function saveProgress(progress) {
  try {
    window.localStorage.setItem("tiny-weather-progress-v2", JSON.stringify(progress));
  } catch { /* see loadProgress */ }
}

const game = new TinyWeatherGame(document.getElementById("stage"));
window.TinyWeatherGame = game;
