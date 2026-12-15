// audio.js — Tiny Weather's voice: every sound is synthesised with
// WebAudio, so the game ships no audio files and works offline.
// A soft music-box arpeggio under the hunt, a chime for each find
// (rising with the combo), a dull thud for a wrong guess, and a
// little fanfare when a scene is cleared.

export class TinyWeatherAudio {
  constructor() {
    this.context = null;
    this.master = null;
    this.muted = false;
    this.musicTimer = null;
    this.musicStep = 0;
  }

  // Browsers only allow audio after a gesture; call from any click/key.
  unlock() {
    if (this.context) {
      if (this.context.state === "suspended") this.context.resume();
      return;
    }
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    this.context = new AudioCtor();
    this.master = this.context.createGain();
    this.master.gain.value = this.muted ? 0 : 0.5;
    this.master.connect(this.context.destination);
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.5, this.context.currentTime, 0.03);
    }
  }

  tone(frequency, { at = 0, length = 0.35, type = "sine", volume = 0.22, slideTo = null } = {}) {
    if (!this.context || this.muted) return;
    const start = this.context.currentTime + at;
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + length);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(this.master);
    osc.start(start);
    osc.stop(start + length + 0.05);
  }

  // A find: two bright notes, higher as the combo grows.
  found(combo = 1) {
    const base = 660 * Math.pow(2, Math.min(combo - 1, 6) / 12);
    this.tone(base, { length: 0.28, type: "triangle", volume: 0.26 });
    this.tone(base * 1.5, { at: 0.07, length: 0.4, type: "triangle", volume: 0.24 });
    this.tone(base * 2, { at: 0.14, length: 0.5, volume: 0.12 });
  }

  wrong() {
    this.tone(170, { length: 0.22, type: "square", volume: 0.07, slideTo: 120 });
    this.tone(85, { length: 0.26, type: "sine", volume: 0.18, slideTo: 60 });
  }

  hint() {
    this.tone(1180, { length: 0.5, volume: 0.10 });
    this.tone(1560, { at: 0.12, length: 0.6, volume: 0.08 });
  }

  click() {
    this.tone(880, { length: 0.09, type: "triangle", volume: 0.10 });
  }

  tick() {
    this.tone(1250, { length: 0.06, type: "square", volume: 0.045 });
  }

  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.tone(freq, { at: i * 0.13, length: 0.55, type: "triangle", volume: 0.22 });
      this.tone(freq * 2, { at: i * 0.13, length: 0.4, volume: 0.06 });
    });
  }

  lose() {
    [392, 349.23, 311.13, 261.63].forEach((freq, i) => {
      this.tone(freq, { at: i * 0.18, length: 0.5, type: "triangle", volume: 0.16 });
    });
  }

  // Gentle music-box loop in C major pentatonic; quiet enough to
  // think over, and it stops the moment the scene ends.
  startMusic() {
    if (this.musicTimer || !this.context) return;
    const melody = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33,
      440, 523.25, 587.33, 659.25, 587.33, 523.25,
      392, 440, 523.25, 587.33, 523.25, 440];
    const playStep = () => {
      if (!this.muted) {
        const freq = melody[this.musicStep % melody.length];
        this.tone(freq, { length: 1.1, volume: 0.045 });
        if (this.musicStep % 6 === 0) {
          this.tone(freq / 2, { length: 2.2, type: "triangle", volume: 0.035 });
        }
      }
      this.musicStep++;
    };
    playStep();
    this.musicTimer = setInterval(playStep, 640);
  }

  stopMusic() {
    if (this.musicTimer) clearInterval(this.musicTimer);
    this.musicTimer = null;
  }
}
