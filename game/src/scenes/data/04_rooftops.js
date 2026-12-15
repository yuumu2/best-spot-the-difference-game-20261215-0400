const object = (kind, x, y, ink, scale = 1, variant = 0, flip = false) =>
  ({ kind, variant, x, y, scale, ink, flip });
const objects = [
  object('star', 55, 76, 'ochre', .85),
  object('moon', 144, 65, 'ochre', 1.45),
  object('star', 223, 98, 'sage', .65, 1),
  object('kite', 325, 71, 'indigo', 1.45, 1),
  object('star', 409, 49, 'ochre', .7),
  object('flag', 523, 81, 'sage', 1.4, 1),
  object('chimney', 72, 206, 'indigo', 1.7, 1),
  object('lamp', 160, 190, 'sage', 1.2),
  object('sign', 420, 214, 'ochre', 1.45),
  object('lantern', 540, 208, 'indigo', 1.5, 1),
  object('tram', 104, 346, 'indigo', 2.65),
  object('child', 216, 368, 'ochre', 1.25),
  object('tram', 335, 350, 'sage', 2.35, 1, true),
  object('lamp', 545, 351, 'ochre', 1.8),
  object('barrel', 62, 481, 'sage', 1.4),
  object('crate', 147, 488, 'indigo', 1.25),
  object('gear', 227, 480, 'ochre', 1.2),
  object('key', 299, 506, 'sage', .85, 1),
  object('child', 376, 482, 'indigo', 1.55, 0, true),
  object('drum', 461, 497, 'sage', 1.15),
  object('gear', 559, 458, 'indigo', .9, 1),
  object('tooth', 576, 514, 'ochre', .65),
];

function diff(id, cx, cy, w, h, type, line, apply) {
  return { id, band: id[0], xPct: Math.round(cx / 616 * 100), cx, cy, w, h,
    bounds: { x: cx - w/2, y: cy - h/2, w, h }, type, line, apply,
    ...(apply.countField ? { drawnW: apply.drawnW } : {}) };
}

export default {
  id: '04_rooftops', name: 'Night Tram Depot', setIndex: 1,
  field: 'wires', dominantInk: 'indigo', objects,
  diffs: [
    diff('A1', 55, 76, 42, 42, 'omission', 'The star west of the moon is gone.',
      { removeObject: 0 }),
    diff('A2', 325, 71, 68, 74, 'flip', 'The kite tail now curls to the left.',
      { flipObject: 3 }),
    diff('A3', 523, 81, 70, 72, 'recolor', 'The depot flag turned ochre.',
      { recolorObject: { index: 5, ink: 'ochre' } }),
    diff('B1', 72, 206, 58, 80, 'recut', 'The chimney now has a round cowl.',
      { recutObject: { index: 6, variant: 0 } }),
    diff('B2', 282, 201, 110, 30, 'count', 'Four insulators now hang where three hung before.',
      { countField: { field: 'insulators', cellIndex: 0, base: 3, delta: 1 }, drawnW: 22 }),
    diff('B3', 420, 202, 74, 92, 'shift', 'The arrow sign moved higher.',
      { shiftObject: { index: 8, dx: 0, dy: -24 } }),
    diff('C1', 216, 368, 52, 64, 'omission', 'The child between the trams is missing.',
      { removeObject: 11 }),
    diff('C2', 335, 350, 116, 114, 'recolor', 'The right tram turned ochre.',
      { recolorObject: { index: 12, ink: 'ochre' } }),
    diff('C3', 451, 320, 50, 54, 'addition', 'A lantern appeared beside the right tram.',
      { addObject: object('lantern', 451, 320, 'sage') }),
    diff('D1', 147, 476, 56, 80, 'shift', 'The blue crate moved toward the tracks.',
      { shiftObject: { index: 15, dx: 0, dy: -24 } }),
    diff('D2', 376, 482, 64, 78, 'recut', 'The child by the drum raised a hand.',
      { recutObject: { index: 18, variant: 1 } }),
    diff('D3', 520, 510, 32, 32, 'addition', 'A loose gear tooth appeared beside the drum.',
      { addObject: object('tooth', 520, 510, 'ochre', .68) }),
  ],
};
