import { INKS } from './carve.js';

export function drawBlot(ctx, x, y, fade) {
  if (fade <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = Math.min(1, fade);
  ctx.fillStyle = INKS.soot;
  ctx.beginPath();
  for (let i = 0; i < 32; i++) {
    const a = i * Math.PI / 16;
    const r = 12 + 4 * Math.sin(7*a) + 3 * Math.cos(13*a);
    ctx.lineTo(r * Math.cos(a), r * Math.sin(a) * .78);
  }
  ctx.closePath();
  ctx.fill();
  for (const [dx, dy, radius] of [[15,-9,3], [-17,5,2], [19,-13,1], [4,15,2]]) {
    ctx.beginPath();
    ctx.arc(dx, dy, radius, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.restore();
}
