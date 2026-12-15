// main.js — Tiny Weather game engine, 24-scene edition.
// Twenty-four painted scenes, twelve hidden differences in each —
// 288 in all. Four ways to hunt: Classic against the clock, Zen
// with no clock and no penalties, Lightning (75 seconds, +4 per
// find, double points) and the Grand Tour (all 24 scenes back to
// back on one shared 20-minute clock). Plus a Daily Hunt, an
// Atlas of every scene, a Journal cataloguing every difference
// you have ever found, and ten badges to earn along the way.
// Combos reward a hot streak, wrong clicks cost five seconds,
// hints ring the neighbourhood of a hiding difference, and a
// brass lens magnifies wherever the mouse roams.

import { SCENES, TOTAL_DIFFERENCES, differenceAt } from "./scenes.js";
import { TinyWeatherAudio } from "./audio.js";
import {
  LAYOUT, drawBackdrop, drawComboPopup, drawCrosshair, drawFooter,
  drawFoundMarker, drawHintRing, drawLensFrame, drawPanelFrame,
  drawTopBar, drawWrongMark,
} from "./hud.js";
import {
  drawAtlas, drawJournal, drawLoseOverlay, drawPauseOverlay, drawWinOverlay,
} from "./screens.js";
import { disc, fillRoundRect, glow, roundRectPath, sparkle } from "./paint-kit.js";
import { FONT_UI } from "./hud.js";

const STAGE_W = 600;
const STAGE_H = 540;
const LENS_RADIUS = 92;
const LENS_ZOOM = 2.1;
const WRONG_TIME_PENALTY = 5;
const LIGHTNING_TIME = 75;
const LIGHTNING_BONUS = 4;
const TOUR_TIME = 20 * 60;

export const MODES = {
  classic: {
    label: "Classic", icon: "◷",
    desc: "Classic: clear each scene before its clock runs out · wrong clicks cost 5 seconds",
  },
  zen: {
    label: "Zen", icon: "☯",
    desc: "Zen mode: no clock, no penalties — just you and the pictures",
  },
  lightning: {
    label: "Lightning", icon: "⚡",
    desc: "Lightning: 75 seconds per scene, +4 seconds per find, double points, one hint",
  },
  grand: {
    label: "Grand Tour", icon: "★",
    desc: "Grand Tour: all 24 scenes back to back on one shared 20-minute clock",
  },
};

export const BADGES = [
  { id: "first-find", icon: "✦", name: "First Find", desc: "Find your first difference" },
  { id: "sharp-eye", icon: "◎", name: "Sharp Eye", desc: "Clear a scene with no wrong clicks" },
  { id: "combo-6", icon: "×6", name: "Combo ×6", desc: "Six finds in a row" },
  { id: "halfway", icon: "½", name: "Halfway There", desc: "Clear 12 of the 24 scenes" },
  { id: "atlas-master", icon: "♛", name: "Atlas Master", desc: "Clear all 24 scenes" },
  { id: "star-collector", icon: "★", name: "Star Collector", desc: "Earn 36 stars in total" },
  { id: "lightning-rod", icon: "⚡", name: "Lightning Rod", desc: "Clear a scene in Lightning mode" },
  { id: "zen-master", icon: "☯", name: "Zen Master", desc: "Clear a scene in Zen mode" },
  { id: "daily-hunter", icon: "☀", name: "Daily Hunter", desc: "Clear the Daily Hunt" },
  { id: "grand-tourist", icon: "✈", name: "Grand Tourist", desc: "Finish the Grand Tour" },
];

class TinyWeatherGame {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.audio = new TinyWeatherAudio();
    this.screen = "map";           // map | journal | playing | paused | won | lost
    this.sceneIndex = 0;
    this.buttons = [];
    this.hover = null;
    this.mouse = { x: -999, y: -999, inside: false };
    this.crosshair = { panel: "A", x: 300, y: 270, visible: false };
    this.lensOn = true;
    this.muted = false;
    this.mode = "classic";         // classic | zen | lightning | grand
    this.tour = null;              // { totalScore, foundTotal, scenesCleared }
    this.dailyActive = false;
    this.mapSelection = 0;
    this.badgeToasts = [];         // { badge, bornAt }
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
  get zen() { return this.mode === "zen"; }
  get foundCount() { return this.found.size; }
  get remaining() { return this.scene.differences.length - this.found.size; }
  get cataloguedCount() {
    return Object.values(this.progress.catalogued)
      .reduce((sum, ids) => sum + ids.length, 0);
  }
  get starsTotal() {
    return this.progress.stars.reduce((sum, s) => sum + (s || 0), 0);
  }
  get dailyIndex() {
    const now = new Date();
    const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    return ((day % SCENES.length) + SCENES.length) % SCENES.length;
  }
  get dailyDoneToday() {
    return this.progress.dailyDone === new Date().toDateString();
  }

  timeLimitFor(scene) {
    if (this.mode === "lightning") return LIGHTNING_TIME;
    if (this.mode === "grand") return TOUR_TIME;
    return scene.timeLimit;
  }

  resetSceneState(keepClock = false) {
    this.found = new Map();        // difference id -> time found
    this.score = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.wrongClicks = 0;
    this.hintsLeft = this.mode === "lightning" ? 1 : 3;
    this.hintsUsed = 0;
    this.hintTarget = null;        // { diff, bornAt }
    if (!keepClock) this.timeLeft = this.timeLimitFor(this.scene);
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

  startScene(index, { continuingTour = false } = {}) {
    this.sceneIndex = index;
    this.mapSelection = index;
    if (this.mode === "grand" && !continuingTour) {
      this.tour = { totalScore: 0, foundTotal: 0, scenesCleared: 0 };
      this.sceneIndex = 0;
      this.mapSelection = 0;
    }
    if (this.mode !== "grand") this.tour = null;
    this.resetSceneState(continuingTour);
    this.screen = "playing";
    this.crosshair.visible = false;
    this.audio.unlock();
    this.audio.startMusic();
    const where = this.mode === "grand"
      ? `Grand Tour scene ${this.sceneIndex + 1} of ${SCENES.length} — `
      : this.dailyActive ? "Daily Hunt — " : "";
    this.say(`${where}${this.scene.title} — ${this.scene.differences.length} differences are hiding.`);
  }

  startDaily() {
    this.dailyActive = true;
    if (this.mode === "grand") this.mode = "classic";
    this.startScene(this.dailyIndex);
  }

  say(message, seconds = 3.2) {
    this.message = message;
    this.messageUntil = this.animTime + seconds * 1000;
  }

  // ---- badges -----------------------------------------------------
  earnBadge(id) {
    if (this.progress.badges.includes(id)) return;
    const badge = BADGES.find((b) => b.id === id);
    if (!badge) return;
    this.progress.badges.push(id);
    saveProgress(this.progress);
    this.badgeToasts.push({ badge, bornAt: this.animTime });
    this.audio.found(9);
  }

  checkCollectionBadges() {
    const cleared = this.progress.stars.filter((s) => s > 0).length;
    if (cleared >= 12) this.earnBadge("halfway");
    if (cleared >= SCENES.length) this.earnBadge("atlas-master");
    if (this.starsTotal >= 36) this.earnBadge("star-collector");
  }

  // ---- core guess -------------------------------------------------
  guessAt(panel, stageX, stageY) {
    if (this.screen !== "playing" || this.winAt) return "ignored";
    const diff = differenceAt(this.scene, new Set(this.found.keys()), stageX, stageY);
    if (diff) {
      this.found.set(diff.id, this.animTime);
      this.combo += 1;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      const points = (100 + (this.combo - 1) * 25) * (this.mode === "lightning" ? 2 : 1);
      this.score += points;
      if (this.mode === "lightning") {
        this.timeLeft = Math.min(99, this.timeLeft + LIGHTNING_BONUS);
      }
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
      // Catalogue the find in the Journal, forever.
      const seen = this.progress.catalogued[this.scene.id] || [];
      if (!seen.includes(diff.id)) {
        seen.push(diff.id);
        this.progress.catalogued[this.scene.id] = seen;
        saveProgress(this.progress);
      }
      this.earnBadge("first-find");
      if (this.combo >= 6) this.earnBadge("combo-6");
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
    if (this.mode === "classic" || this.mode === "lightning") {
      this.score += Math.round(this.timeLeft) * 5;  // daylight bonus
    }
    const slips = this.wrongClicks + this.hintsUsed * 2;
    this.starsEarned = slips <= 3 ? 3 : slips <= 7 ? 2 : 1;
    const i = this.sceneIndex;
    this.progress.stars[i] = Math.max(this.progress.stars[i] || 0, this.starsEarned);
    this.progress.best[i] = Math.max(this.progress.best[i] || 0, this.score);
    if (this.tour) {
      this.tour.totalScore += this.score;
      this.tour.foundTotal += this.scene.differences.length;
      this.tour.scenesCleared += 1;
      if (this.sceneIndex === SCENES.length - 1) {
        this.progress.tourBest = Math.max(this.progress.tourBest || 0, this.tour.totalScore);
        this.earnBadge("grand-tourist");
      }
    }
    if (this.dailyActive) {
      this.progress.dailyDone = new Date().toDateString();
      this.earnBadge("daily-hunter");
    }
    saveProgress(this.progress);
    if (this.wrongClicks === 0) this.earnBadge("sharp-eye");
    if (this.mode === "lightning") this.earnBadge("lightning-rod");
    if (this.mode === "zen") this.earnBadge("zen-master");
    this.checkCollectionBadges();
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

  setMode(mode) {
    if (!MODES[mode]) return;
    this.mode = mode;
    this.dailyActive = false;
    this.audio.unlock();
    this.say(MODES[mode].desc, 3);
  }

  toggleZen() {
    if (this.mode === "zen") this.setMode("classic");
    else if (this.mode === "classic") this.setMode("zen");
    else this.say("Zen is a mode of its own — pick it on the Atlas.", 2.4);
  }

  toggleMute() {
    this.muted = !this.muted;
    this.audio.unlock();
    this.audio.setMuted(this.muted);
  }

  goToMap() {
    this.screen = "map";
    this.tour = null;
    this.dailyActive = false;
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
      if (hit && hit.id.startsWith("scene-")) this.mapSelection = Number(hit.id.slice(6));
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
    if (id.startsWith("scene-")) {
      this.dailyActive = false;
      this.startScene(Number(id.slice(6)));
    } else if (id.startsWith("mode-")) this.setMode(id.slice(5));
    else if (id === "daily") this.startDaily();
    else if (id === "journal") this.screen = "journal";
    else if (id === "back") this.goToMap();
    else if (id === "hint") this.useHint();
    else if (id === "lens") this.lensOn = !this.lensOn;
    else if (id === "sound") this.toggleMute();
    else if (id === "pause") this.togglePause();
    else if (id === "resume") this.togglePause();
    else if (id === "restart") {
      if (this.mode === "grand") this.startScene(0);
      else this.startScene(this.sceneIndex);
    } else if (id === "map") this.goToMap();
    else if (id === "next") {
      if (this.mode === "grand" && this.tour) {
        this.startScene(Math.min(this.sceneIndex + 1, SCENES.length - 1),
          { continuingTour: true });
      } else {
        this.dailyActive = false;
        this.startScene(Math.min(this.sceneIndex + 1, SCENES.length - 1));
      }
    } else if (id === "zen") this.toggleZen();
  }

  handleKey(event) {
    const key = event.key.toLowerCase();
    this.audio.unlock();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "tab"].includes(key)) {
      event.preventDefault();
    }
    if (this.screen === "journal") {
      if (key === "escape" || key === "j" || key === "enter") this.goToMap();
      return;
    }
    if (this.screen === "map") {
      if (key === "c") this.setMode("classic");
      else if (key === "z") this.setMode("zen");
      else if (key === "t") this.setMode("lightning");
      else if (key === "g") this.setMode("grand");
      else if (key === "j") this.screen = "journal";
      else if (key === "d") this.startDaily();
      else if (key.startsWith("arrow")) {
        const cols = 6;
        let next = this.mapSelection;
        if (key === "arrowleft") next -= 1;
        if (key === "arrowright") next += 1;
        if (key === "arrowup") next -= cols;
        if (key === "arrowdown") next += cols;
        this.mapSelection = Math.max(0, Math.min(SCENES.length - 1, next));
      } else if (key === "enter" || key === " ") {
        this.dailyActive = false;
        this.startScene(this.mapSelection);
      } else {
        // Keys 1-9 pick scenes 1-9; 0, - and = pick 10, 11 and 12.
        const index = key === "0" ? 9 : key === "-" ? 10 : key === "=" ? 11
          : Number(key) - 1;
        if (index >= 0 && index < SCENES.length) {
          this.dailyActive = false;
          this.startScene(index);
        }
      }
      return;
    }
    if (key === "z") { this.toggleZen(); return; }
    if (key === "h") this.useHint();
    else if (key === "l") this.lensOn = !this.lensOn;
    else if (key === "m") this.toggleMute();
    else if (key === "p" || key === "escape") this.togglePause();
    else if (key === "r" && this.screen !== "playing") this.pressButton("restart");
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
  // ?shot=1..4 stages the exact moments the maker captured: the
  // Atlas of all 24 scenes, a Ferris Wheel hunt, Lightning mode
  // under the brass lens, and the Journal with its badges.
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
    const richProgress = () => {
      const stars = [3, 2, 3, 2, 3, 2, 3, 3, 2, 3, 2, 3, 3, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      const best = stars.map((s, i) => (s ? 1900 + ((i * 137) % 700) : 0));
      const catalogued = {};
      SCENES.forEach((scene, i) => {
        const n = stars[i] ? 12 : i === 14 ? 7 : i === 15 ? 4 : 0;
        if (n) catalogued[scene.id] = scene.differences.slice(0, n).map((d) => d.id);
      });
      return {
        stars, best, catalogued,
        badges: ["first-find", "sharp-eye", "combo-6", "halfway", "zen-master", "daily-hunter"],
        dailyDone: new Date().toDateString(), tourBest: 0,
      };
    };
    if (shot === "1") {
      this.screen = "map";
      this.mode = "classic";
      this.mapSelection = 13;
      this.progress = richProgress();
    } else if (shot === "2") {
      // The Grand Ferris Wheel mid-hunt, five found, seven hiding.
      stage(13, ["top-cabin", "hub-star", "firework-left", "booth-sign", "balloon"], {
        score: 2140, combo: 5, timeLeft: 198, hintsLeft: 3,
      });
      this.popups = [{ x: LAYOUT.width / 2, y: LAYOUT.panelY + 42,
        points: 200, combo: 5, bornAt: this.animTime - 350 }];
      this.say("The hub star turned teal  +200", 60);
    } else if (shot === "3") {
      // Lightning mode in the Sakura garden, brass lens out.
      this.mode = "lightning";
      stage(15, ["sun-rays", "crane", "bridge-lantern", "koi"], {
        score: 2650, combo: 4, timeLeft: 41, hintsLeft: 1, hintsUsed: 0,
      });
      this.mouse = { x: LAYOUT.panelBX + 232, y: LAYOUT.panelY + 308, inside: true };
      this.popups = [{ x: LAYOUT.width / 2, y: LAYOUT.panelY + 42,
        points: 350, combo: 4, bornAt: this.animTime - 350 }];
      this.say("⚡ Lightning: +4 seconds — the crane flew away  +350", 60);
    } else if (shot === "4") {
      this.screen = "journal";
      this.progress = richProgress();
    } else if (shot.startsWith("scene-")) {
      // Any scene staged mid-hunt (used to proof every painting).
      const index = Math.max(0, Math.min(SCENES.length - 1, Number(shot.slice(6)) - 1));
      const ids = SCENES[index].differences.slice(0, 3).map((d) => d.id);
      stage(index, ids, { score: 1250, combo: 3, timeLeft: 207, hintsLeft: 3 });
      this.say(`${SCENES[index].title} — twelve differences are hiding.`, 60);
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
    this.badgeToasts = this.badgeToasts.filter((t) => this.animTime - t.bornAt < 3400);
    if (this.message && this.animTime > this.messageUntil) this.message = null;
  }

  draw() {
    const ctx = this.ctx;
    this.buttons = [];
    drawBackdrop(ctx, this.animTime);
    if (this.screen === "map") {
      drawAtlas(ctx, {
        scenes: SCENES,
        thumbs: this.sceneImages.map((pair) => pair.A),
        progress: this.progress,
        totalScore: this.progress.best.reduce((a, b) => a + (b || 0), 0),
        starsTotal: this.starsTotal,
        catalogued: this.cataloguedCount,
        totalDifferences: TOTAL_DIFFERENCES,
        badgesEarned: this.progress.badges.length,
        badgesTotal: BADGES.length,
        mode: this.mode,
        modes: MODES,
        dailyIndex: this.dailyIndex,
        dailyDone: this.dailyDoneToday,
        selection: this.mapSelection,
        hover: this.hover,
        time: this.animTime,
        message: this.message,
      }, this.buttons);
      this.drawBadgeToasts(ctx);
      return;
    }
    if (this.screen === "journal") {
      drawJournal(ctx, {
        scenes: SCENES,
        progress: this.progress,
        badges: BADGES,
        catalogued: this.cataloguedCount,
        totalDifferences: TOTAL_DIFFERENCES,
        starsTotal: this.starsTotal,
        hover: this.hover,
        time: this.animTime,
      }, this.buttons);
      this.drawBadgeToasts(ctx);
      return;
    }
    this.drawPlayfield(ctx);
    if (this.screen === "paused") {
      drawPauseOverlay(ctx, { hover: this.hover, mode: this.mode }, this.buttons);
    } else if (this.screen === "won") {
      drawWinOverlay(ctx, {
        scene: this.scene, stars: this.starsEarned, score: this.score,
        timeLeft: this.timeLeft, wrongClicks: this.wrongClicks,
        hintsUsed: this.hintsUsed, isLast: this.sceneIndex === SCENES.length - 1,
        hover: this.hover, time: this.animTime, mode: this.mode,
        tour: this.tour, sceneIndex: this.sceneIndex, sceneCount: SCENES.length,
        daily: this.dailyActive,
      }, this.buttons);
    } else if (this.screen === "lost") {
      drawLoseOverlay(ctx, {
        scene: this.scene, foundCount: this.foundCount,
        total: this.scene.differences.length, hover: this.hover,
        mode: this.mode, tour: this.tour,
        sceneIndex: this.sceneIndex, sceneCount: SCENES.length,
      }, this.buttons);
    }
    this.drawBadgeToasts(ctx);
  }

  drawBadgeToasts(ctx) {
    const toast = this.badgeToasts[0];
    if (!toast) return;
    const age = this.animTime - toast.bornAt;
    const slide = Math.min(1, age / 320);
    const fade = age > 2900 ? Math.max(0, 1 - (age - 2900) / 500) : 1;
    const w = 430, h = 58;
    const x = (LAYOUT.width - w) / 2;
    const y = 84 - (1 - slide) * 70;
    ctx.save();
    ctx.globalAlpha = fade;
    glow(ctx, LAYOUT.width / 2, y + h / 2, 240, "#ffc95e", 0.4);
    fillRoundRect(ctx, x, y, w, h, 29, "rgba(24,17,58,0.96)");
    ctx.strokeStyle = "#ffc95e";
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, x, y, w, h, 29);
    ctx.stroke();
    disc(ctx, x + 36, y + h / 2, 21, "#ffc95e");
    ctx.fillStyle = "#5e3a08";
    ctx.font = `bold 19px ${FONT_UI}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(toast.badge.icon, x + 36, y + h / 2 + 1);
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffe9a3";
    ctx.font = `bold 19px ${FONT_UI}`;
    ctx.fillText(`Badge earned: ${toast.badge.name}`, x + 68, y + 22);
    ctx.fillStyle = "rgba(255,243,224,0.8)";
    ctx.font = `14px ${FONT_UI}`;
    ctx.fillText(toast.badge.desc, x + 68, y + 43);
    ctx.restore();
  }

  drawPlayfield(ctx) {
    const shake = this.animTime < this.shakeUntil
      ? Math.sin(this.animTime * 0.09) * 5 : 0;
    drawTopBar(ctx, {
      scene: this.scene, remaining: this.remaining,
      total: this.scene.differences.length, foundCount: this.foundCount,
      timeLeft: this.timeLeft, timeLimit: this.timeLimitFor(this.scene),
      score: this.tour ? this.tour.totalScore + this.score : this.score,
      hintsLeft: this.hintsLeft, lensOn: this.lensOn,
      muted: this.muted, hover: this.hover, mode: this.mode,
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
      mode: this.mode, tour: this.tour,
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

function blankProgress() {
  return {
    stars: Array(SCENES.length).fill(0),
    best: Array(SCENES.length).fill(0),
    catalogued: {},
    badges: [],
    dailyDone: "",
    tourBest: 0,
  };
}

function loadProgress() {
  try {
    const raw = window.localStorage.getItem("tiny-weather-progress-v3");
    if (raw) {
      const parsed = JSON.parse(raw);
      const progress = blankProgress();
      if (Array.isArray(parsed.stars)) {
        parsed.stars.forEach((v, i) => { if (i < SCENES.length) progress.stars[i] = v || 0; });
      }
      if (Array.isArray(parsed.best)) {
        parsed.best.forEach((v, i) => { if (i < SCENES.length) progress.best[i] = v || 0; });
      }
      if (parsed.catalogued && typeof parsed.catalogued === "object") {
        progress.catalogued = parsed.catalogued;
      }
      if (Array.isArray(parsed.badges)) progress.badges = parsed.badges;
      if (typeof parsed.dailyDone === "string") progress.dailyDone = parsed.dailyDone;
      if (typeof parsed.tourBest === "number") progress.tourBest = parsed.tourBest;
      return progress;
    }
  } catch { /* private mode: progress simply will not persist */ }
  return blankProgress();
}

function saveProgress(progress) {
  try {
    window.localStorage.setItem("tiny-weather-progress-v3", JSON.stringify(progress));
  } catch { /* see loadProgress */ }
}

const game = new TinyWeatherGame(document.getElementById("stage"));
window.TinyWeatherGame = game;
