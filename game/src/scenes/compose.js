export function resolveScene(scene, variant) {
  const objects = structuredClone(scene.objects);
  const counts = new Map();
  const proof = variant === 'proof';
  for (const diff of scene.diffs) {
    const a = diff.apply;
    if (a.countField) {
      const c = a.countField;
      const delta = c.delta ?? diff.delta;
      counts.set(diff.id, {
        field: c.field ?? diff.field,
        cellIndex: c.cellIndex ?? diff.cellIndex,
        delta: proof ? delta : 0,
        drawnW: c.drawnW ?? diff.drawnW,
        cx: c.cx ?? diff.cx,
        cy: c.cy ?? diff.cy,
        masterCount: c.base,
        proofCount: c.base + delta,
      });
      continue;
    }
    if (!proof) continue;
    if (a.removeObject != null) {
      objects[a.removeObject.index ?? a.removeObject] = null;
    }
    if (a.addObject) objects.push(structuredClone(a.addObject.object ?? a.addObject));
    if (a.recolorObject != null) {
      const r = a.recolorObject;
      objects[r.index ?? r].ink = r.ink ?? a.ink;
    }
    if (a.recutObject != null) {
      const r = a.recutObject;
      objects[r.index ?? r].variant = r.variant ?? a.variant;
    }
    if (a.shiftObject != null) {
      const s = a.shiftObject;
      const obj = objects[s.index ?? s];
      obj.x += s.dx ?? a.dx ?? 0;
      obj.y += s.dy ?? a.dy ?? 0;
    }
    if (a.flipObject != null) {
      const f = a.flipObject;
      const obj = objects[f.index ?? f];
      obj.flip = !obj.flip;
    }
  }
  return { objects: objects.filter(obj => obj !== null), counts };
}
