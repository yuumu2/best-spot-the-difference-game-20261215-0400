import { resolveScene } from '../scenes/compose.js';
import { rngFor } from '../util/rng.js';
import { INKS } from './carve.js';
import { drawField, drawCounts } from './fields.js';
import { drawKind } from './kinds/index.js';

export function drawScene(ctx, scene, variant) {
  const { objects, counts } = resolveScene(scene, variant);
  // Composition filters removed slots. Keep the original block numbers for jitter.
  const removed = new Set();
  if (variant === 'proof') {
    for (const diff of scene.diffs) {
      const removal = diff.apply.removeObject;
      if (removal != null) removed.add(removal.index ?? removal);
    }
  }

  ctx.save();
  try {
    const panel = new Path2D();
    panel.rect(0, 0, 616, 560);
    ctx.clip(panel);
    ctx.fillStyle = INKS.cream;
    ctx.fillRect(0, 0, 616, 560);
    drawField(ctx, scene, rngFor(scene.id, 'field'));
    drawCounts(ctx, scene, counts, variant);
    let index = 0;
    for (const obj of objects) {
      while (removed.has(index)) index++;
      drawKind(ctx, obj, rngFor(scene.id, index));
      index++;
    }
  } finally {
    ctx.restore();
  }
}
