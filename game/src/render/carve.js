export const INKS = {
  indigo: '#2b3a67', ochre: '#c8871a', sage: '#7a8b5a',
  soot: '#26221e', cream: '#f3ead8', vermilion: '#bf3522',
};

export function hatch(ctx, x, y, w, h, ink, rng, spacing = 6) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = INKS[ink] ?? ink;
  ctx.lineCap = 'round';
  for (let i = -h; i < w; i += Math.max(1, spacing)) {
    ctx.lineWidth = 0.8 + rng() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x + i + rng(), y + h);
    ctx.lineTo(x + i + h + rng() * 2, y);
    ctx.stroke();
  }
  ctx.restore();
}

export function gouge(ctx, rng, x, y, len = 9) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.4 + rng() * 0.3);
  ctx.fillStyle = INKS.cream;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.3, -1 - rng(), len, 0);
  ctx.quadraticCurveTo(len * 0.6, 1 + rng(), 0, 0);
  ctx.fill();
  ctx.restore();
}

export function keyline(ctx, pathFn, weight = 3) {
  ctx.save();
  ctx.strokeStyle = INKS.soot;
  ctx.lineWidth = weight;
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.beginPath();
  pathFn(ctx);
  ctx.stroke();
  ctx.restore();
}
