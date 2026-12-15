import { INKS } from './carve.js';

export function drawPaper(ctx, x, y, w, h, seedKey, textureOnly = false) {
  let seed = 2166136261;
  for (const c of String(seedKey)) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619);
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  ctx.save();
  ctx.translate(x, y);
  if (!textureOnly) {
    ctx.fillStyle = INKS.cream;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.fillStyle = INKS.soot;
  ctx.globalAlpha = .105;
  for (let i = 0; i < w * h / 115; i++) {
    ctx.fillRect(random() * (w - 3), random() * h, .5 + random() * 2.5, .8);
  }
  for (let i = 0; i < 7; i++) {
    ctx.globalAlpha = .048 * (1 - i / 7);
    ctx.strokeStyle = INKS.soot;
    ctx.lineWidth = 2;
    ctx.strokeRect(i + 1, i + 1, w - 2*i - 2, h - 2*i - 2);
  }
  ctx.globalAlpha = .12;
  for (let i = 0; i < w; i += 2) {
    const depth = random() * 3;
    ctx.fillRect(i, 0, 2, depth);
    ctx.fillRect(i, h - depth, 2, depth);
  }
  ctx.restore();
}
