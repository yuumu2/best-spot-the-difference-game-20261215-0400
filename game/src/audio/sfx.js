let audio;

export function ensureCtx() {
  try {
    const Context = globalThis.AudioContext ?? globalThis.webkitAudioContext;
    if (!Context) return null;
    audio ??= new Context();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    return audio;
  } catch {
    return null;
  }
}

function play(type, startHz, endHz, duration, volume, delay = 0) {
  try {
    const ctx = ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + .004);
    gain.gain.exponentialRampToValueAtTime(.0001, t + duration);
    gain.connect(ctx.destination);
    let source;
    if (type === 'noise') {
      source = ctx.createBufferSource();
      const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
      source.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(startHz, t);
      filter.frequency.exponentialRampToValueAtTime(endHz, t + duration);
      source.connect(filter).connect(gain);
    } else {
      source = ctx.createOscillator();
      source.type = type;
      source.frequency.setValueAtTime(startHz, t);
      source.frequency.exponentialRampToValueAtTime(endHz, t + duration);
      source.connect(gain);
    }
    source.start(t);
    source.stop(t + duration);
  } catch {
    // Audio is optional on restricted browsers.
  }
}

export function thup() {
  play('sine', 164, 46, .19, .42);
  play('noise', 2200, 480, .06, .3);
}

export function tick() {
  play('square', 990, 690, .055, .075);
}

export function hiss() {
  play('noise', 5500, 1500, .34, .32);
}

export function roll() {
  play('noise', 360, 3100, .42, .55);
  play('noise', 2400, 310, .24, .23, .19);
}

export function chime() {
  play('sine', 659, 659, .43, .19);
  play('sine', 988, 988, .61, .16, .115);
}
