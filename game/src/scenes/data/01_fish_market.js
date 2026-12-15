const object = (kind, x, y, ink, scale = 1, variant = 0, flip = false) =>
  ({ kind, variant, x, y, scale, ink, flip });
const objects = [
  object('moon', 76, 65, 'ochre', 1.4),
  object('gull', 180, 93, 'indigo', .8),
  object('gull', 263, 54, 'sage', 1.1, 1, true),
  object('flag', 436, 69, 'ochre', 1.2),
  object('gull', 550, 96, 'indigo', .9, 1),
  object('boat', 75, 205, 'sage', 1.65),
  object('rope', 166, 189, 'indigo', 1.2),
  object('sailboat', 269, 205, 'indigo', 2.2),
  object('boat', 409, 208, 'ochre', 1.8, 1, true),
  object('net', 546, 198, 'sage', 1.65),
  object('stall', 85, 344, 'indigo', 2.1),
  object('basket', 183, 376, 'ochre', 1.1),
  object('fish', 268, 320, 'sage', 1.4, 1),
  object('fish', 285, 382, 'indigo', 1, 0, true),
  object('stall', 511, 344, 'sage', 2.2, 1),
  object('crate', 67, 489, 'ochre', 1.55),
  object('cat', 173, 484, 'indigo', 1.45),
  object('shell', 249, 515, 'sage', .7),
  object('barrel', 335, 478, 'sage', 1.65),
  object('basket', 440, 496, 'ochre', 1.25, 1),
  object('oar', 540, 476, 'indigo', 1.4),
  object('shell', 584, 522, 'ochre', .55, 1),
];

function diff(id, cx, cy, w, h, type, line, apply) {
  return { id, band: id[0], xPct: Math.round(cx / 616 * 100), cx, cy, w, h,
    bounds: { x: cx - w/2, y: cy - h/2, w, h }, type, line, apply };
}

export default {
  id: '01_fish_market', name: 'Fish Market at Dawn', setIndex: 0,
  field: 'scales', dominantInk: 'indigo', objects,
  diffs: [
    diff('A1', 76, 65, 68, 68, 'recolor', 'The dawn moon turned sage.',
      { recolorObject: { index: 0, ink: 'sage' } }),
    diff('A2', 263, 54, 58, 56, 'omission', 'The high gull has flown away.',
      { removeObject: 2 }),
    diff('A3', 436, 69, 62, 62, 'recut', 'The pennant now has a forked end.',
      { recutObject: { index: 3, variant: 1 } }),
    diff('B1', 166, 189, 56, 56, 'omission', 'The mast stay-rope is missing.',
      { removeObject: 6 }),
    diff('B2', 409, 208, 92, 92, 'recolor', 'The boat beside the net turned indigo.',
      { recolorObject: { index: 8, ink: 'indigo' } }),
    diff('C1', 183, 376, 54, 52, 'omission', 'The basket beside the striped stall is gone.',
      { removeObject: 11 }),
    diff('C2', 268, 320, 70, 54, 'recolor', 'The broad fish turned ochre.',
      { recolorObject: { index: 12, ink: 'ochre' } }),
    diff('C3', 397, 356, 54, 52, 'addition', 'A second basket appeared by the right stall.',
      { addObject: object('basket', 397, 356, 'sage', 1.1) }),
    diff('D1', 173, 473, 72, 92, 'shift', 'The dock cat moved up toward the stalls.',
      { shiftObject: { index: 16, dx: 0, dy: -22 } }),
    diff('D2', 396, 449, 38, 38, 'addition', 'A spiral shell appeared beside the barrel.',
      { addObject: object('shell', 396, 449, 'indigo', .8, 1) }),
  ],
};
