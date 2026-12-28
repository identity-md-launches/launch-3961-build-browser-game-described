// All sound, made from noise and a few oscillators. Underneath: rain on the
// window, a slow turn of four soft chords, and plucked notes picked from the chord
// of the moment. On top: paper, wood and ink, panned to where they happen.
import type { Kit } from '../platform/kit/types';

/** Four chords, low to high, in hertz. Every pluck and every chime takes its notes from the one that is sounding. */
const CHORDS: ReadonlyArray<readonly number[]> = [
  [110, 164.81, 196, 261.63, 329.63, 392, 523.25],
  [87.31, 174.61, 220, 261.63, 329.63, 440, 523.25],
  [130.81, 164.81, 196, 293.66, 329.63, 392, 587.33],
  [98, 146.83, 220, 246.94, 293.66, 440, 493.88],
];
const CHORD_SECONDS = 9.6;
const BEAT = 0.6;

export class Sound {
  private readonly noise: AudioBuffer;
  private readonly music: GainNode;
  private readonly foley: GainNode;
  private readonly rain: GainNode;
  private chord = -1;
  private chordLeft = 0;
  private beatLeft = 0.4;
  private beat = 0;
  private drip = 0.2;
  private last = 3;
  /** How far through the ten sheets, 0 to 1: the plucks come closer together. */
  private depth = 0;

  constructor(private readonly kit: Kit) {
    const { ctx, out } = kit.audio;
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    this.foley = ctx.createGain();
    this.foley.gain.value = 1;
    this.foley.connect(out);
    this.music = ctx.createGain();
    this.music.gain.value = 0.8;
    const echo = ctx.createDelay(1);
    echo.delayTime.value = BEAT * 0.75;
    const again = ctx.createGain();
    again.gain.value = 0.34;
    const dull = ctx.createBiquadFilter();
    dull.type = 'lowpass';
    dull.frequency.value = 1500;
    this.music.connect(out);
    this.music.connect(echo);
    echo.connect(dull);
    dull.connect(again);
    again.connect(echo);
    again.connect(out);

    // Rain: a soft hiss outside the glass, and the room's own low hush.
    this.rain = ctx.createGain();
    this.rain.gain.value = 0.02;
    this.rain.connect(out);
    this.loop('bandpass', 2400, 0.4, this.rain, 0.8);
    const hush = ctx.createGain();
    hush.gain.value = 0.045;
    hush.connect(out);
    this.loop('lowpass', 260, 0.5, hush, 1);
    const gust = ctx.createOscillator();
    gust.frequency.value = 0.07;
    const sway = ctx.createGain();
    sway.gain.value = 0.007;
    gust.connect(sway);
    sway.connect(this.rain.gain);
    gust.start();
  }

  private loop(type: BiquadFilterType, frequency: number, q: number, into: AudioNode, rate: number): void {
    const { ctx } = this.kit.audio;
    const source = ctx.createBufferSource();
    source.buffer = this.noise;
    source.loop = true;
    source.playbackRate.value = rate;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    source.connect(filter);
    filter.connect(into);
    source.start();
  }

  setDepth(depth: number): void { this.depth = depth; }

  /** Keeps the rain and the music going. Called every frame, on the title and end screens too. */
  update(dt: number): void {
    // Until the browser lets sound start, its clock stands still and notes would pile up on one moment.
    if (this.kit.audio.ctx.state !== 'running') return;
    this.drip -= dt;
    if (this.drip <= 0) {
      this.drip = 0.08 + Math.random() * 0.5;
      this.tick(1500 + Math.random() * 2600, 0.006 + Math.random() * 0.012, Math.random() * 1.6 - 0.8);
    }
    this.chordLeft -= dt;
    if (this.chordLeft <= 0) {
      this.chordLeft = CHORD_SECONDS;
      this.chord = (this.chord + 1) % CHORDS.length;
      this.beat = 0;
      this.beatLeft = 0;
      const notes = CHORDS[this.chord];
      for (const [n, gain] of [[1, 0.03], [2, 0.026], [3, 0.022], [4, 0.014]]) this.pad(notes[n], gain);
      this.pluck(notes[0], 0.15, 0, 2.6);
    }
    this.beatLeft -= dt;
    if (this.beatLeft > 0) return;
    this.beatLeft += BEAT;
    const strong = this.beat % 4 === 0;
    this.beat += 1;
    if (Math.random() > (strong ? 0.75 : 0.3) + this.depth * 0.22) return;
    const step = Math.floor(Math.random() * 5) - 2;
    this.last = Math.min(6, Math.max(2, this.last + (step === 0 ? 1 : step)));
    const notes = CHORDS[Math.max(0, this.chord)];
    this.pluck(notes[this.last], 0.075 + (strong ? 0.025 : 0), Math.random() * 0.02);
    if (strong && Math.random() < 0.4) this.pluck(notes[Math.max(1, this.last - 2)], 0.05, 0.03);
  }

  /** The pointer has taken hold of a crease. */
  touch(pan: number): void {
    this.rub(0.05, 0.05, 3400, 5200, 0, pan);
    this.tick(2100, 0.03, pan);
  }

  /** Paper in the air: a rush of air with crackle through it. Unfolding falls where folding rises. */
  turn(seconds: number, back: boolean, pan: number): void {
    const long = Math.max(0.12, seconds);
    this.rub(long, 0.17, back ? 2600 : 900, back ? 800 : 3000, 0, pan);
    const grains = Math.round(long * 22);
    for (let i = 0; i < grains; i += 1) {
      const k = (i + Math.random()) / grains;
      this.rub(0.012 + Math.random() * 0.02, 0.05 + 0.09 * Math.sin(k * Math.PI), 2600 + Math.random() * 3200, 1800 + Math.random() * 1500, k * long * 0.9, pan);
    }
  }

  /** A flap comes down, and a nail runs along the fold. More layers land lower. */
  land(layers: number, pan: number): void {
    const deep = Math.min(layers, 14);
    this.rub(0.07, 0.34, 1700 - deep * 50, 500, 0, pan);
    this.thump(158 - deep * 5, 0.24, 0, pan);
    this.rub(0.17, 0.075, 2200, 5200, 0.07, pan);
  }

  stiff(pan: number): void {
    this.thump(112, 0.24, 0, pan);
    this.thump(94, 0.2, 0.09, pan);
    for (let i = 0; i < 4; i += 1) this.rub(0.02, 0.1, 1900, 1200, i * 0.04, pan);
  }

  /** Nothing in reach, or nothing to undo. */
  none(): void { this.thump(130, 0.13, 0, 0); }

  /** Dots have come to rest on the stamp: one more note of the chord for each. */
  dot(count: number, pan: number): void {
    const notes = CHORDS[Math.max(0, this.chord)];
    this.tick(900, 0.12, pan);
    for (let i = 0; i < count; i += 1) this.pluck(notes[Math.min(6, 3 + i)] * 2, 0.17, 0.03 + i * 0.09, 1.9);
  }

  /** The stamp comes down (after `delay`), and the chord opens out. */
  solved(delay: number, pan: number): void {
    this.rub(delay, 0.09, 500, 1500, 0, pan);
    this.thump(88, 0.6, delay, pan);
    this.thump(190, 0.24, delay, pan);
    this.rub(0.09, 0.4, 900, 300, delay, pan);
    this.rub(0.12, 0.1, 1500, 700, delay + 0.16, pan);
    const notes = CHORDS[Math.max(0, this.chord)];
    [1, 2, 3, 4, 5, 6].forEach((n, i) => this.pluck(notes[n] * 2, 0.16, delay + 0.14 + i * 0.085, 2.2));
  }

  /** Every sheet done: the last chord, rung slowly from the bottom. */
  finale(): void {
    this.chord = 2;
    this.chordLeft = CHORD_SECONDS;
    CHORDS[2].forEach((note, i) => this.pluck(note, 0.17, i * 0.16, 3.4));
    CHORDS[2].slice(3).forEach((note, i) => this.pluck(note * 2, 0.12, 1.3 + i * 0.16, 3));
    for (const n of [1, 2, 3, 4]) this.pad(CHORDS[2][n], 0.045);
  }

  sheet(): void {
    this.rub(0.42, 0.15, 700, 2400, 0, 0);
    this.thump(120, 0.1, 0.4, 0);
  }

  /** A finished sheet goes on the pile. */
  file(pan: number): void {
    this.rub(0.4, 0.13, 2000, 700, 0, pan * 0.4);
    this.thump(140, 0.16, 0.42, pan);
  }

  private panned(pan: number): StereoPannerNode {
    const node = this.kit.audio.ctx.createStereoPanner();
    node.pan.value = Math.min(0.8, Math.max(-0.8, pan));
    node.connect(this.foley);
    return node;
  }

  private rub(seconds: number, gain: number, from: number, to: number, delay: number, pan: number): void {
    const { ctx } = this.kit.audio;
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
    level.connect(this.panned(pan));
    source.start(start, Math.random() * 1.4, seconds + 0.02);
  }

  private thump(pitch: number, gain: number, delay: number, pan: number): void {
    const { ctx } = this.kit.audio;
    const start = ctx.currentTime + delay;
    const tone = ctx.createOscillator();
    tone.type = 'sine';
    tone.frequency.setValueAtTime(pitch, start);
    tone.frequency.exponentialRampToValueAtTime(pitch * 0.55, start + 0.14);
    const level = ctx.createGain();
    level.gain.setValueAtTime(0.0001, start);
    level.gain.exponentialRampToValueAtTime(gain, start + 0.004);
    level.gain.exponentialRampToValueAtTime(0.0001, start + 0.2);
    tone.connect(level);
    level.connect(this.panned(pan));
    tone.start(start);
    tone.stop(start + 0.22);
  }

  /** A short, high, woody click: a drop on the glass, a nail on a crease. */
  private tick(pitch: number, gain: number, pan: number): void {
    const { ctx } = this.kit.audio;
    const start = ctx.currentTime;
    const tone = ctx.createOscillator();
    tone.type = 'sine';
    tone.frequency.setValueAtTime(pitch, start);
    tone.frequency.exponentialRampToValueAtTime(pitch * 0.6, start + 0.03);
    const level = ctx.createGain();
    level.gain.setValueAtTime(gain, start);
    level.gain.exponentialRampToValueAtTime(0.0001, start + 0.045);
    tone.connect(level);
    level.connect(this.panned(pan));
    tone.start(start);
    tone.stop(start + 0.06);
  }

  /** One held note of the chord: two reeds a hair apart, swelling and fading under the next. */
  private pad(pitch: number, gain: number): void {
    const { ctx } = this.kit.audio;
    const start = ctx.currentTime;
    const end = start + CHORD_SECONDS + 2.4;
    const warm = ctx.createBiquadFilter();
    warm.type = 'lowpass';
    warm.frequency.setValueAtTime(420, start);
    warm.frequency.linearRampToValueAtTime(950, start + CHORD_SECONDS * 0.5);
    warm.frequency.linearRampToValueAtTime(420, end);
    const level = ctx.createGain();
    level.gain.setValueAtTime(0.0001, start);
    level.gain.linearRampToValueAtTime(gain, start + 3);
    level.gain.setValueAtTime(gain, start + CHORD_SECONDS - 0.8);
    level.gain.linearRampToValueAtTime(0.0001, end);
    warm.connect(level);
    level.connect(this.music);
    for (const detune of [-5, 6]) {
      const reed = ctx.createOscillator();
      reed.type = 'triangle';
      reed.frequency.value = pitch;
      reed.detune.value = detune;
      reed.connect(warm);
      reed.start(start);
      reed.stop(end + 0.05);
    }
  }

  private pluck(pitch: number, gain: number, delay: number, ring = 1.5): void {
    const { ctx } = this.kit.audio;
    const start = ctx.currentTime + delay;
    for (const [times, share, length] of [[1, 1, ring], [3.98, 0.16, 0.25]]) {
      const tone = ctx.createOscillator();
      tone.type = 'sine';
      tone.frequency.value = pitch * times;
      const level = ctx.createGain();
      level.gain.setValueAtTime(0.0001, start);
      level.gain.exponentialRampToValueAtTime(gain * share, start + 0.008);
      level.gain.exponentialRampToValueAtTime(0.0001, start + length);
      tone.connect(level);
      level.connect(this.music);
      tone.start(start);
      tone.stop(start + length + 0.05);
    }
  }
}
