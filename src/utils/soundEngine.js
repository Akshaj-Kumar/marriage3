/**
 * Serene Indian Temple & Shehnai-inspired Web Audio Soundscape
 * Synthesizes a soothing Tanpura drone + Raag Yaman pentatonic notes + sacred temple bell chime
 * Zero external asset dependencies — works cleanly offline and across all deployments.
 */

class TempleWeddingSoundEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.masterGain = null;
    this.droneOscs = [];
    this.melodyTimer = null;
    this.listeners = new Set();
    this.stepIndex = 0;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.isPlaying));
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  start() {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;

    this.isPlaying = true;
    this.notify();

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.22, now + 1.8);

    // Gentle Tanpura drone: Sa (130.81 Hz C3), Pa (196.00 Hz G3), upper Sa (261.63 Hz C4)
    const droneFreqs = [130.81, 196.0, 261.63];
    this.droneOscs = droneFreqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, now);

      gain.gain.setValueAtTime(idx === 0 ? 0.14 : 0.08, now);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      return { osc, gain };
    });

    // Raag Bhupali / Yaman warm serene santoor/flute phrases
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const pattern = [0, 2, 4, 5, 4, 2, 3, 1, 0, 4, 6, 5, 4, 2, 0];

    const playNote = () => {
      if (!this.isPlaying || !this.ctx) return;
      const t = this.ctx.currentTime;
      const freq = scale[pattern[this.stepIndex % pattern.length]];
      this.stepIndex += 1;

      const osc = this.ctx.createOscillator();
      const subOsc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(freq * 2, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, t);
      filter.frequency.exponentialRampToValueAtTime(420, t + 1.4);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);

      osc.connect(filter);
      subOsc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(t);
      subOsc.start(t);
      osc.stop(t + 2.2);
      subOsc.stop(t + 2.2);
    };

    playNote();
    this.melodyTimer = window.setInterval(playNote, 1350);
  }

  stop() {
    if (!this.isPlaying || !this.ctx) return;
    this.isPlaying = false;
    this.notify();

    if (this.melodyTimer) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    const oscs = [...this.droneOscs];
    this.droneOscs = [];
    window.setTimeout(() => {
      oscs.forEach(({ osc }) => {
        try {
          osc.stop();
        } catch {
          // ignore already stopped
        }
      });
    }, 650);
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  playTempleBell() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const partials = [523.25, 1046.5, 1567.98, 2217.46];
    partials.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      const amp = 0.09 / (idx + 1);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(amp, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + (1.8 - idx * 0.25));

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 2.0);
    });
  }
}

export const soundEngine = new TempleWeddingSoundEngine();
