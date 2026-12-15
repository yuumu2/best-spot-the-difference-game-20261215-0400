import { RATES } from '../config/rates.js';

export function drawLoupeRing(ctx, cx, cy) {
  ctx.save();
  ctx.strokeStyle = '#b08d2f';
  for (const inset of [0, 6]) {
    ctx.lineWidth = inset ? 2 : 4;
    ctx.beginPath();
    ctx.arc(cx, cy, RATES.LOUPE_RADIUS - inset, 0, 2 * Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}
