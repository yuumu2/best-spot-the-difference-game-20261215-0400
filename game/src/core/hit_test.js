import { RATES } from '../config/rates.js';

export function hitDiff(diffs, foundIds, x, y) {
  const pad = RATES.HIT_TOLERANCE;
  let best = null;
  let area = Infinity;
  for (const diff of diffs) {
    if (foundIds.has(diff.id)) continue;
    const b = diff.bounds;
    const w = b.w ?? b.width ?? b[2];
    const h = b.h ?? b.height ?? b[3];
    const left = b.x ?? b[0] ?? diff.cx - w / 2;
    const top = b.y ?? b[1] ?? diff.cy - h / 2;
    if (x < left - pad || x > left + w + pad ||
        y < top - pad || y > top + h + pad) continue;
    if (w * h < area) {
      best = diff;
      area = w * h;
    }
  }
  return best;
}
