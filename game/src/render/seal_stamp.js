import { RATES } from '../config/rates.js';
import { INKS } from './carve.js';

export function drawSeal(ctx, cx, cy, { number, kind, scale = 1 }) {
  const r = RATES.SEAL_RADIUS * scale;
  const wet = kind === 'wet';
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = wet ? INKS.vermilion : '#a83927';
  ctx.lineWidth = RATES.SEAL_STROKE;
  ctx.setLineDash(wet ? [] : [12, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineCap = 'round';
  if (wet) {
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, 0, r - 1, 3.55, 4.65);
    ctx.stroke();
  } else {
    ctx.strokeStyle = INKS.cream;
    ctx.lineWidth = 1.6;
    for (const a of [.16, 2.2, 4.1]) {
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(r - 4, 2);
      ctx.lineTo(r, -1);
      ctx.lineTo(r + 4, 1);
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.fillStyle = INKS.cream;
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, 2 * Math.PI);
  ctx.fill();
  ctx.fillStyle = INKS.vermilion;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(number, 0, 1);
  if (kind === 'loupe') {
    ctx.translate(.68 * r, .68 * r);
    ctx.strokeStyle = INKS.soot;
    ctx.lineWidth = 3;
    ctx.fillStyle = INKS.cream;
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(5, 5);
    ctx.lineTo(11, 11);
    ctx.stroke();
  }
  ctx.restore();
}
