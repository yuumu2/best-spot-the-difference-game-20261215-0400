import { drawVessel } from './vessels.js';
import { drawCreature } from './creatures.js';
import { drawStructure } from './structures.js';
import { drawObject } from './objects.js';
import { drawMotif } from './motifs.js';

const families = new Map();
for (const [draw, kinds] of [
  [drawVessel, 'boat sailboat net oar'],
  [drawCreature, 'gull fish cat pigeon child kite'],
  [drawStructure, 'house chimney shutter window stall cabinet desk tram'],
  [drawObject, 'lantern moon flag rope basket drum gear plant book lamp crate barrel sign letter letterR letterP'],
  [drawMotif, 'star tassel insulator label tooth shell cup key spool'],
]) {
  for (const kind of kinds.split(' ')) families.set(kind, draw);
}

export function drawKind(ctx, obj, rng) {
  const draw = families.get(obj.kind);
  if (!draw) throw new RangeError('Unknown drawing kind ' + obj.kind);
  const scale = obj.scale ?? 1;
  ctx.save();
  try {
    ctx.translate(obj.x, obj.y);
    ctx.scale(obj.flip ? -scale : scale, scale);
    ctx.rotate((rng() - 0.5) * 0.045);
    draw(ctx, obj, rng);
  } finally {
    ctx.restore();
  }
}
