import { INKS } from './carve.js';

export function drawErrata(ctx, session, area) {
  const { x, y, w, h } = area;
  const rank = diff => session.found.get(diff.id)?.order ?? Infinity;
  const items = [...session.scene.diffs].sort((a, b) => rank(a) - rank(b));
  const rows = Math.ceil(items.length / 2);
  const pitch = (h - 17) / rows;
  ctx.save();
  ctx.fillStyle = INKS.cream;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = INKS.indigo;
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText("THE APPRENTICE'S ERRATA", x + 12, y + 13);
  ctx.font = Math.min(12, pitch) + 'px sans-serif';
  items.forEach((diff, i) => {
    const order = session.found.get(diff.id)?.order;
    const left = x + 12 + Math.floor(i / rows) * w/2;
    const baseline = y + 14 + (i % rows + 1) * pitch;
    ctx.fillStyle = order ? INKS.vermilion : '#68645e';
    ctx.fillText(order ?? '–', left, baseline);
    ctx.fillStyle = order ? INKS.soot : '#68645e';
    ctx.fillText(diff.line, left + 18, baseline, w/2 - 36);
  });
  ctx.restore();
}
