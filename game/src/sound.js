// The Lantern Keeper — every sound is a small WebAudio synth, no audio files.
// The context starts on the first click or keypress, so the page never asks
// for anything before the player touches it.

let context = null;
let master = null;

function audio() {
  if (context === null) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
    master = context.createGain();
    master.gain.value = 0.16;
    master.connect(context.destination);
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

/** A short tone that slides from `from` to `to` over `seconds`. */
function tone(from, to, seconds, type = 'sine', when = 0) {
  const ctx = audio();
  if (!ctx) return;
  const start = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), start + seconds);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(1, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  osc.connect(gain);
  gain.connect(master);
  osc.start(start);
  osc.stop(start + seconds + 0.05);
}

/** A burst of filtered noise, for thunder and the sea. */
function noise(seconds, cutoff = 400, when = 0) {
  const ctx = audio();
  if (!ctx) return;
  const start = ctx.currentTime + when;
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = cutoff;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.9, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  source.start(start);
}

export const sound = {
  /** Wake the audio context without playing anything (first click). */
  unlock() {
    audio();
  },
  click() {
    tone(660, 520, 0.07, 'triangle');
  },
  talk() {
    tone(420, 500, 0.06, 'sine');
    tone(500, 440, 0.05, 'sine', 0.07);
  },
  pickup() {
    tone(523, 523, 0.09, 'sine');
    tone(659, 659, 0.09, 'sine', 0.08);
    tone(784, 784, 0.14, 'sine', 0.16);
  },
  unlockChest() {
    tone(180, 90, 0.16, 'square');
    noise(0.12, 900, 0.02);
    tone(392, 392, 0.1, 'sine', 0.18);
  },
  lampOn() {
    tone(220, 880, 0.7, 'sine');
    tone(330, 1320, 0.7, 'triangle', 0.1);
    noise(0.5, 2400, 0.05);
  },
  purr() {
    for (let i = 0; i < 5; i += 1) tone(90, 70, 0.12, 'sawtooth', i * 0.14);
  },
  thunder() {
    noise(1.4, 220);
  },
  win() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((n, i) => tone(n, n, 0.35, 'triangle', i * 0.16));
  },
  denied() {
    tone(220, 160, 0.12, 'square');
  },
};
