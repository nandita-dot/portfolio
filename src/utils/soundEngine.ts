// Synthesized Web Audio API lofi beats + tactile key engine (lazy-loaded only after user interaction).

const BPM = 72;
const STEP_SEC = 60 / BPM / 4; // 16th-note grid (~0.2083s)
const SWING_OFFSET_SEC = 0.018; // subtle human swing on off-beat 16ths

// 4-bar jazzy chord loop (Dm9 -> G13 -> Cmaj9 -> Am9)
const LOFI_PROGRESSION: ReadonlyArray<{ bassHz: number; chordHz: number[] }> = [
  { bassHz: 73.42, chordHz: [146.83, 174.61, 220.0, 261.63, 329.63] },
  { bassHz: 98.0, chordHz: [146.83, 174.61, 220.0, 246.94, 329.63] },
  { bassHz: 65.41, chordHz: [130.81, 196.0, 246.94, 293.66, 329.63] },
  { bassHz: 55.0, chordHz: [130.81, 164.81, 196.0, 246.94, 293.66] },
];

class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private warmFilter: BiquadFilterNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private vinylSource: AudioBufferSourceNode | null = null;
  private vinylGain: GainNode | null = null;
  private schedulerTimer: number | null = null;
  private nextStepTime = 0;
  private currentStep = 0;
  private currentBar = 0;
  private isPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private ensureNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = Math.floor(ctx.sampleRate * 2);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private createVinylCrackleBuffer(ctx: AudioContext): AudioBuffer {
    const len = Math.floor(ctx.sampleRate * 2.5);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      const dust = (Math.random() * 2 - 1) * 0.03;
      const crackle = Math.random() < 0.0014 ? (Math.random() * 2 - 1) * 0.42 : 0;
      data[i] = dust + crackle;
    }
    return buffer;
  }

  private scheduleChord(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    frequencies: number[],
    durationSec: number,
    peakGain = 0.036,
  ) {
    const chordFilter = ctx.createBiquadFilter();
    chordFilter.type = 'lowpass';
    chordFilter.frequency.setValueAtTime(860, time);
    chordFilter.frequency.exponentialRampToValueAtTime(520, time + durationSec);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peakGain, time + 0.065);
    env.gain.exponentialRampToValueAtTime(peakGain * 0.55, time + durationSec * 0.55);
    env.gain.exponentialRampToValueAtTime(0.0001, time + durationSec);

    chordFilter.connect(env);
    env.connect(dest);

    frequencies.forEach((hz, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      const detuneCents = (idx - 2) * 3.5;
      osc.frequency.setValueAtTime(hz, time);
      osc.detune.setValueAtTime(detuneCents, time);
      osc.connect(chordFilter);
      osc.start(time);
      osc.stop(time + durationSec + 0.05);
    });
  }

  private scheduleBass(ctx: AudioContext, dest: AudioNode, time: number, hz: number, durationSec: number) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(hz, time);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.11, time + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, time + durationSec);

    osc.connect(env);
    env.connect(dest);
    osc.start(time);
    osc.stop(time + durationSec + 0.04);
  }

  private scheduleKick(ctx: AudioContext, dest: AudioNode, time: number, strength = 1) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(112, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.085);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(240, time);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.24 * strength, time + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);

    osc.connect(filter);
    filter.connect(env);
    env.connect(dest);

    osc.start(time);
    osc.stop(time + 0.26);
  }

  private scheduleSnare(ctx: AudioContext, dest: AudioNode, time: number, strength = 1) {
    // Muffled vinyl brush / noise component
    const noise = ctx.createBufferSource();
    noise.buffer = this.ensureNoiseBuffer(ctx);

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(1050, time);
    bandpass.Q.setValueAtTime(0.9, time);

    const noiseEnv = ctx.createGain();
    noiseEnv.gain.setValueAtTime(0.0001, time);
    noiseEnv.gain.linearRampToValueAtTime(0.075 * strength, time + 0.005);
    noiseEnv.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);

    noise.connect(bandpass);
    bandpass.connect(noiseEnv);
    noiseEnv.connect(dest);

    noise.start(time);
    noise.stop(time + 0.12);

    // Subtle wooden rim body
    const body = ctx.createOscillator();
    const bodyEnv = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(190, time);
    body.frequency.exponentialRampToValueAtTime(125, time + 0.045);

    bodyEnv.gain.setValueAtTime(0.05 * strength, time);
    bodyEnv.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);

    body.connect(bodyEnv);
    bodyEnv.connect(dest);
    body.start(time);
    body.stop(time + 0.065);
  }

  private scheduleHat(ctx: AudioContext, dest: AudioNode, time: number, accent = 1) {
    const noise = ctx.createBufferSource();
    noise.buffer = this.ensureNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(4200, time);
    filter.Q.setValueAtTime(1.4, time);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.022 * accent, time + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.032);

    noise.connect(filter);
    filter.connect(env);
    env.connect(dest);
    noise.start(time);
    noise.stop(time + 0.04);
  }

  private scheduleStep(stepIndex: number, barIndex: number, time: number) {
    const ctx = this.ctx;
    const dest = this.warmFilter;
    if (!ctx || !dest) return;

    const chordEntry = LOFI_PROGRESSION[barIndex % LOFI_PROGRESSION.length];
    const barDuration = STEP_SEC * 16;

    // Main chord swell on beat 1, gentle half-bar re-voicing on beat 3
    if (stepIndex === 0) {
      this.scheduleChord(ctx, dest, time, chordEntry.chordHz, barDuration * 0.56, 0.035);
      this.scheduleBass(ctx, dest, time, chordEntry.bassHz, STEP_SEC * 6.5);
    } else if (stepIndex === 8) {
      this.scheduleChord(ctx, dest, time, chordEntry.chordHz.slice(1), barDuration * 0.44, 0.024);
      this.scheduleBass(ctx, dest, time, chordEntry.bassHz * 1.5, STEP_SEC * 3.5);
    } else if (stepIndex === 10) {
      this.scheduleBass(ctx, dest, time, chordEntry.bassHz, STEP_SEC * 4.5);
    }

    // Dusty lofi boom-bap drum pattern
    if (stepIndex === 0 || stepIndex === 7 || stepIndex === 10) {
      this.scheduleKick(ctx, dest, time, stepIndex === 7 ? 0.65 : 1);
    }
    if (barIndex % 4 === 3 && stepIndex === 14) {
      this.scheduleKick(ctx, dest, time, 0.55);
    }

    if (stepIndex === 4 || stepIndex === 12) {
      this.scheduleSnare(ctx, dest, time, 1);
    }

    if (stepIndex % 2 === 0) {
      this.scheduleHat(ctx, dest, time, stepIndex % 4 === 0 ? 1 : 0.72);
    } else if (stepIndex === 15 && barIndex % 2 === 1) {
      this.scheduleHat(ctx, dest, time, 0.55);
    }
  }

  private runScheduler = () => {
    const ctx = this.ctx;
    if (!ctx || !this.isPlaying) return;

    // Guard against tab-backgrounding gaps
    if (this.nextStepTime < ctx.currentTime - 0.5) {
      this.nextStepTime = ctx.currentTime + 0.05;
    }

    while (this.nextStepTime < ctx.currentTime + 0.18) {
      const swing = this.currentStep % 2 === 1 ? SWING_OFFSET_SEC : 0;
      this.scheduleStep(this.currentStep, this.currentBar, this.nextStepTime + swing);
      this.nextStepTime += STEP_SEC;
      this.currentStep += 1;
      if (this.currentStep >= 16) {
        this.currentStep = 0;
        this.currentBar = (this.currentBar + 1) % LOFI_PROGRESSION.length;
      }
    }
  };

  public startAmbient() {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;

    try {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.55, now + 0.65);

      const warmFilter = ctx.createBiquadFilter();
      warmFilter.type = 'lowpass';
      warmFilter.frequency.setValueAtTime(1450, now);
      warmFilter.Q.setValueAtTime(0.65, now);

      warmFilter.connect(master);
      master.connect(ctx.destination);

      // Soft background vinyl warmth
      const vinyl = ctx.createBufferSource();
      vinyl.buffer = this.createVinylCrackleBuffer(ctx);
      vinyl.loop = true;

      const vinylFilter = ctx.createBiquadFilter();
      vinylFilter.type = 'bandpass';
      vinylFilter.frequency.setValueAtTime(1900, now);
      vinylFilter.Q.setValueAtTime(0.7, now);

      const vinylGain = ctx.createGain();
      vinylGain.gain.setValueAtTime(0.08, now);

      vinyl.connect(vinylFilter);
      vinylFilter.connect(vinylGain);
      vinylGain.connect(master);
      vinyl.start(now);

      this.masterGain = master;
      this.warmFilter = warmFilter;
      this.vinylSource = vinyl;
      this.vinylGain = vinylGain;
      this.currentStep = 0;
      this.currentBar = 0;
      this.nextStepTime = now + 0.06;
      this.isPlaying = true;

      this.runScheduler();
      this.schedulerTimer = window.setInterval(this.runScheduler, 75);
    } catch {
      this.stopAmbient();
    }
  }

  public stopAmbient() {
    this.isPlaying = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    try {
      this.vinylSource?.stop();
      this.vinylGain?.disconnect();
      this.warmFilter?.disconnect();
      this.masterGain?.disconnect();
    } catch {
      // Ignore teardown errors
    } finally {
      this.vinylSource = null;
      this.vinylGain = null;
      this.warmFilter = null;
      this.masterGain = null;
    }
  }

  public playKeyClick(pitchHz = 620) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(pitchHz, now);
      osc.frequency.exponentialRampToValueAtTime(pitchHz * 0.52, now + 0.028);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);

      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.036);
    } catch {
      // Ignore synthesis failure
    }
  }

  public playJumpTone() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(587.33, now + 0.08);

      gain.gain.setValueAtTime(0.018, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.1);
    } catch {
      // Ignore synthesis failure
    }
  }

  public dispose() {
    this.stopAmbient();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const soundEngine = new RetroSoundEngine();
