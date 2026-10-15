/**
 * Sound: optional, off by default, presentation only.
 *
 * Every sound is caused by a real change in state, never by time spent or progress:
 * - activity: a soft low pulse per step, louder with more changed cells, panned
 *   toward where they changed. Oscillators become an audible steady rhythm.
 * - cause: a brief tone when the player changes cells or sets a boundary.
 * - diverged / reconverged: a falling or rising pair when compared threads start
 *   or stop differing.
 * - lost: a short downward glide when a followed structure is lost.
 * No loops, no reward sounds. Nothing here reads or writes simulation state.
 */

/** Gain for a step that changed `changes` cells: zero for none, logarithmic, capped low. */
export function activityGain(changes: number): number {
  if (changes <= 0) return 0;
  return Math.min(0.05, 0.011 * Math.log2(1 + changes));
}

/** Stereo position for a change centred at `x` with the view centred at `viewX`, `halfWidth` cells either side. */
export function panFor(x: number, viewX: number, halfWidth: number): number {
  if (!(halfWidth > 0)) return 0;
  return Math.max(-0.6, Math.min(0.6, ((x - viewX) / halfWidth) * 0.6));
}

/** Pulses closer together than this are merged, so fast play stays a texture, not a buzz. */
export const MIN_PULSE_GAP = 0.12;

export class Sound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private enabled = false;
  private pendingChanges = 0;
  private pendingX = 0;
  private lastPulse = -Infinity;

  get on(): boolean {
    return this.enabled;
  }

  /** Turning sound on must happen inside a user gesture the first time (browser autoplay rules). */
  setEnabled(on: boolean): void {
    this.enabled = on;
    if (!on) {
      void this.ctx?.suspend();
      return;
    }
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) {
        this.enabled = false;
        return;
      }
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.8;
      this.master.connect(this.ctx.destination);
    }
    void this.ctx.resume();
  }

  /** Call from any user gesture: a context created before one starts suspended. */
  wake(): void {
    if (this.enabled && this.ctx?.state === 'suspended') void this.ctx.resume();
  }

  /** One simulation step changed `changes` cells, centred at pan position `pan` (−1…1). */
  activity(changes: number, pan: number): void {
    if (!this.ready()) return;
    this.pendingX = (this.pendingX * this.pendingChanges + pan * changes) / Math.max(1, this.pendingChanges + changes);
    this.pendingChanges += changes;
    const now = this.ctx!.currentTime;
    if (now - this.lastPulse < MIN_PULSE_GAP) return;
    const gain = activityGain(this.pendingChanges);
    if (gain > 0) this.tone(196, gain, 0.22, this.pendingX);
    this.lastPulse = now;
    this.pendingChanges = 0;
    this.pendingX = 0;
  }

  cause(): void {
    if (!this.ready()) return;
    this.tone(523.25, 0.045, 0.3);
    this.tone(784, 0.012, 0.25);
  }

  diverged(): void {
    if (!this.ready()) return;
    this.tone(392, 0.04, 0.35);
    this.tone(293.66, 0.04, 0.5, 0, 0.16);
  }

  reconverged(): void {
    if (!this.ready()) return;
    this.tone(293.66, 0.035, 0.35);
    this.tone(392, 0.035, 0.5, 0, 0.16);
  }

  lost(): void {
    if (!this.ready()) return;
    this.tone(330, 0.035, 0.45, 0, 0, 220);
  }

  private ready(): boolean {
    return this.enabled && !!this.ctx && this.ctx.state === 'running';
  }

  private tone(freq: number, gain: number, dur: number, pan = 0, delay = 0, glideTo?: number): void {
    const ctx = this.ctx!;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(gain, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let out: AudioNode = env;
    if (pan !== 0 && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      env.connect(p);
      out = p;
    }
    osc.connect(env);
    out.connect(this.master!);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }
}
