import { INKS } from './carve.js';

export function drawSheen(ctx, panel, frontPct, { phase, rewetMarks = 0, lampSeed = 0 } = {}) {
  const { x, y, w, h } = panel;
  const front = w * frontPct / 100;
  ctx.save();
  ctx.translate(x, y);
  ctx.save();
  ctx.beginPath();
  ctx.rect(front, 0, w - front, h);
  ctx.clip();
  ctx.fillStyle = '#fff';
  ctx.globalAlpha = .13;
  for (let i = -h; i < w; i += 97) {
    ctx.beginPath();
    ctx.moveTo(i, h);
    ctx.lineTo(i + 34, h);
    ctx.lineTo(i + h + 10, 0);
    ctx.lineTo(i + h, 0);
    ctx.fill();
  }
  if (rewetMarks > 0) {
    ctx.globalAlpha = .055;
    for (let j = 8; j < h; j += 23) ctx.fillRect(front, j, w - front, 6);
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(62,43,14,.46)';
  ctx.fillRect(Math.max(0, Math.min(w - 2, front - 1)), 0, 2, h);
  ctx.translate(Math.max(13, Math.min(w - 13, front)), 2);
  ctx.strokeStyle = INKS.soot;
  ctx.lineWidth = 2;
  ctx.fillStyle = '#b08d2f';
  ctx.beginPath();
  ctx.moveTo(-5, 1);
  ctx.lineTo(5, 1);
  ctx.lineTo(11, 17);
  ctx.lineTo(-11, 17);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff1a0';
  ctx.globalAlpha = phase === 'results' ? 1 : .88 + .12 * Math.sin(lampSeed * 17);
  ctx.beginPath();
  ctx.arc(0, 18, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
