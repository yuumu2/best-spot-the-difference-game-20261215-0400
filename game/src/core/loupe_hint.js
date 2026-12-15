import { RATES } from '../config/rates.js';
import { rngFor } from '../util/rng.js';

export function pickLoupeTarget(diffs, foundIds, frontPct) {
  let ahead = null;
  let behind = null;
  for (const diff of diffs) {
    if (foundIds.has(diff.id)) continue;
    if (diff.xPct > frontPct) {
      if (!ahead || diff.xPct < ahead.xPct) ahead = diff;
    } else if (!behind || diff.xPct > behind.xPct) {
      behind = diff;
    }
  }
  return ahead ?? behind;
}

export function loupeOffset(diff) {
  const rng = rngFor('loupe', diff.id);
  const angle = rng() * Math.PI * 2;
  const radius = Math.sqrt(rng()) * RATES.LOUPE_MAX_OFFSET;
  return {
    dx: Math.cos(angle) * radius,
    dy: Math.sin(angle) * radius,
  };
}
