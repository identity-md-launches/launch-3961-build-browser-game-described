// All sound, made from noise and a few oscillators: paper turning and landing,
// ink meeting the stamp, and a slow run of soft plucked notes underneath.
import type { Kit } from '../platform/kit/types';

const NOTES = [196, 220, 261.63, 293.66, 329.63, 392, 440, 523.25];

export class Sound {
  private readonly noise: AudioBuffer;
  private readonly music: GainNode;
  private wait = 0.6;
  private last = 3;

  constructor(private readonly kit: Kit) {
    const { ctx, out } = kit.audio;
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    this.music = ctx.createGain();
    this.music.gain.value = 0.85;
    const echo = ctx.createDelay(1);
    echo.delayTime.value = 0.42;
    const again = ctx.createGain();
    again.gain.value = 0.34;
    const dull = ctx.createBiquadFilter();
    dull.type = 'lowpass';
    dull.frequency.value = 1400;
    this.music.connect(out);
    this.music.connect(echo);
    echo.connect(dull);
    dull.connect(again);
    again.connect(echo);
    again.connect(out);
    // The quiet of a room at night.
    const room = ctx.createBufferSource();
    room.buffer = this.noise;
    room.loop = true;
    const walls = ctx.createBiquadFilter();
    walls.type = 'lowpass';
    walls.frequency.value = 320;
    const level = ctx.createGain();
    level.gain.value = 0.028;
    room.connect(walls);
    walls.connect(level);
    level.connect(out);
    room.start();
  }

  /** Keeps the music going. Called every frame. */
  update(dt: number): void {
    this.wait -= dt;
    if (this.wait > 0) return;
    const step = Math.floor(Math.random() * 5) - 2;
    this.last = Math.min(NOTES.length - 1, Math.max(0, this.last + (step === 0 ? 1 : step)));
    this.pluck(NOTES[this.last], 0.1, 0);
    if (Math.random() < 0.35) this.pluck(NOTES[Math.max(0, this.last - 2)] / 2, 0.09, 0.02);
    this.wait = [0.9, 0.9, 1.8, 2.7][Math.floor(Math.random() * 4)];
  }

  /** The pointer has taken hold of a crease. */
  touch(): void { this.rub(0.045, 0.035, 3800, 5200, 0); }

  turn(seconds: number, back: boolean): void {
    this.rub(Math.max(0.1, seconds), 0.2, back ? 2600 : 1100, back ? 900 : 3000, 0);
  }

  land(layers: number): void {
    this.rub(0.09, 0.3, 1500, 500, 0);
    this.thump(150 - Math.min(layers, 12) * 5, 0.22, 0);
  }

  stiff(): void {
    this.thump(105, 0.24, 0);
    this.thump(92, 0.2, 0.09);
  }

  /** A dot has come to rest on the stamp. */
  dot(count: number): void { this.pluck(NOTES[Math.min(NOTES.length - 1, 3 + count)], 0.26, 0.04); }

  solved(): void {
    this.thump(82, 0.6, 0.1);
    this.rub(0.12, 0.35, 700, 300, 0.1);
    [0, 2, 4, 7].forEach((n, i) => this.pluck(NOTES[n], 0.24, 0.3 + i * 0.11));
  }

  sheet(): void { this.rub(0.4, 0.16, 700, 2400, 0); }

  private rub(seconds: number, gain: number, from: number, to: number, delay: number): void {
    const { ctx, out } = this.kit.audio;
    const start = ctx.currentTime + delay;
    const source = ctx.createBufferSource();
    source.buffer = this.noise;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.Q.value = 0.8;
    band.frequency.setValueAtTime(from, start);
    band.frequency.exponentialRampToValueAtTime(to, start + seconds);
    const level = ctx.createGain();
    level.gain.setValueAtTime(0.0001, start);
    level.gain.exponentialRampToValueAtTime(gain, start + seconds * 0.35);
    level.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    source.connect(band);
    band.connect(level);
    level.connect(out);
    source.start(start, Math.random() * 1.4, seconds + 0.02);
  }

  private thump(pitch: number, gain: number, delay: number): void {
    const { ctx, out } = this.kit.audio;
    const start = ctx.currentTime + delay;
    const tone = ctx.createOscillator();
    tone.type = 'sine';
    tone.frequency.setValueAtTime(pitch, start);
    tone.frequency.exponentialRampToValueAtTime(pitch * 0.55, start + 0.14);
    const level = ctx.createGain();
    level.gain.setValueAtTime(gain, start);
    level.gain.exponentialRampToValueAtTime(0.0001, start + 0.2);
    tone.connect(level);
    level.connect(out);
    tone.start(start);
    tone.stop(start + 0.22);
  }

  private pluck(pitch: number, gain: number, delay: number): void {
    const { ctx } = this.kit.audio;
    const start = ctx.currentTime + delay;
    for (const [times, share, ring] of [[1, 1, 1.5], [3.98, 0.16, 0.25]]) {
      const tone = ctx.createOscillator();
      tone.type = 'sine';
      tone.frequency.value = pitch * times;
      const level = ctx.createGain();
      level.gain.setValueAtTime(0.0001, start);
      level.gain.exponentialRampToValueAtTime(gain * share, start + 0.008);
      level.gain.exponentialRampToValueAtTime(0.0001, start + ring);
      tone.connect(level);
      level.connect(this.music);
      tone.start(start);
      tone.stop(start + ring + 0.05);
    }
  }
}
