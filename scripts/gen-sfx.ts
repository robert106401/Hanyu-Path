/**
 * gen-sfx renders the sound effects in src/sfx.shared.ts to WAV files in assets/sfx,
 * so the phone apps play the same chimes the web synthesises with Web Audio.
 * Run after changing NOTES or WAVE: npx tsx scripts/gen-sfx.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { NOTES, peakGain, SoundEffect, WAVE, type Wave } from '../src/sfx.shared';

const RATE = 22050;
const FLOOR = 0.0001;
const ATTACK = 0.02;
const OUT = join(__dirname, '..', 'assets', 'sfx');

const oscillator = (wave: Wave, phase: number): number => {
  if (wave === 'sine') return Math.sin(2 * Math.PI * phase);
  const t = phase - Math.floor(phase);
  return t < 0.25 ? 4 * t : t < 0.75 ? 2 - 4 * t : 4 * t - 4;
};

// envelope mirrors the web's exponential ramps: FLOOR → peak over ATTACK, then peak → FLOOR by the note's end.
const envelope = (t: number, len: number, peak: number): number => {
  if (t < 0 || t > len) return 0;
  if (t < ATTACK) return FLOOR * Math.pow(peak / FLOOR, t / ATTACK);
  return peak * Math.pow(FLOOR / peak, (t - ATTACK) / (len - ATTACK));
};

const render = (effect: SoundEffect): Int16Array => {
  const notes = NOTES[effect];
  const wave = WAVE[effect];
  const peak = peakGain(wave);
  const seconds = Math.max(...notes.map(([, start, len]) => start + len)) + 0.05;
  const samples = new Int16Array(Math.ceil(seconds * RATE));
  for (let i = 0; i < samples.length; i++) {
    const t = i / RATE;
    let sum = 0;
    for (const [freq, start, len] of notes) sum += oscillator(wave, freq * (t - start)) * envelope(t - start, len, peak);
    samples[i] = Math.round(Math.max(-1, Math.min(1, sum)) * 32767);
  }
  return samples;
};

const wav = (samples: Int16Array): Buffer => {
  const data = Buffer.from(samples.buffer);
  const head = Buffer.alloc(44);
  head.write('RIFF', 0);
  head.writeUInt32LE(36 + data.length, 4);
  head.write('WAVEfmt ', 8);
  head.writeUInt32LE(16, 16);
  head.writeUInt16LE(1, 20);
  head.writeUInt16LE(1, 22);
  head.writeUInt32LE(RATE, 24);
  head.writeUInt32LE(RATE * 2, 28);
  head.writeUInt16LE(2, 32);
  head.writeUInt16LE(16, 34);
  head.write('data', 36);
  head.writeUInt32LE(data.length, 40);
  return Buffer.concat([head, data]);
};

mkdirSync(OUT, { recursive: true });
for (const effect of Object.values(SoundEffect)) {
  writeFileSync(join(OUT, `${effect}.wav`), wav(render(effect)));
  console.log(`assets/sfx/${effect}.wav`);
}
