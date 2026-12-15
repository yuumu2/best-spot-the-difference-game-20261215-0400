const object = (kind, x, y, ink, scale = 1, variant = 0, flip = false) =>
  ({ kind, variant, x, y, scale, ink, flip });
const objects = [
  object('kite', 79, 69, 'ochre', 1.45),
  object('pigeon', 189, 89, 'sage', 1.25, 1),
  object('pigeon', 294, 60, 'indigo', 1.05, 1, true),
  object('moon', 542, 75, 'ochre', 1.55),
  object('chimney', 72, 201, 'sage', 1.7),
  object('pigeon', 158, 227, 'indigo', 1.1),
  object('house', 266, 206, 'ochre', 2.35),
  object('flag', 374, 184, 'sage', 1.35, 1),
  object('pigeon', 462, 219, 'indigo', 1.3, 0, true),
  object('chimney', 554, 205, 'indigo', 1.6, 1),
  object('house', 86, 350, 'indigo', 2.25, 1),
  object('shutter', 184, 354, 'ochre', 1.45),
  object('window', 270, 352, 'sage', 1.6),
  object('shutter', 356, 354, 'ochre', 1.45, 0, true),
  object('house', 526, 350, 'sage', 2.2),
  object('basket', 67, 491, 'sage', 1.3),
  object('pigeon', 148, 475, 'ochre', 1.05),
  object('pigeon', 218, 502, 'indigo', 1.05, 0, true),
  object('crate', 316, 482, 'ochre', 1.8),
  object('cat', 418, 482, 'indigo', 1.55, 0, true),
  object('spool', 502, 507, 'sage', .85),
  object('pigeon', 563, 458, 'sage', 1, 1),
];

function diff(id, cx, cy, w, h, type, line, apply) {
  return { id, band: id[0], xPct: Math.round(cx / 616 * 100), cx, cy, w, h,
    bounds: { x: cx - w/2, y: cy - h/2, w, h }, type, line, apply };
}

export default {
  id: '03_aviary', name: 'Rooftop Pigeon Loft', setIndex: 0,
  field: 'feathers', dominantInk: 'indigo', objects,
  diffs: [
    diff('A1', 79, 69, 68, 72, 'recolor', 'The kite turned indigo.',
      { recolorObject: { index: 0, ink: 'indigo' } }),
    diff('A2', 294, 60, 52, 48, 'omission', 'The higher pigeon flew away.',
      { removeObject: 2 }),
    diff('A3', 414, 87, 50, 50, 'addition', 'A star appeared to the left of the moon.',
      { addObject: object('star', 414, 87, 'ochre') }),
    diff('B1', 72, 201, 58, 80, 'recut', 'The left chimney cowl changed from round to square.',
      { recutObject: { index: 4, variant: 1 } }),
    diff('B2', 462, 206, 64, 86, 'shift', 'The pigeon by the square chimney rose a little.',
      { shiftObject: { index: 8, dx: 0, dy: -26 } }),
    diff('C1', 184, 354, 54, 68, 'omission', 'The left shutter is missing.',
      { removeObject: 11 }),
    diff('C2', 270, 352, 72, 76, 'recolor', 'The loft window turned indigo.',
      { recolorObject: { index: 12, ink: 'indigo' } }),
    diff('C3', 434, 315, 50, 46, 'addition', 'A pigeon landed beside the right roof.',
      { addObject: object('pigeon', 434, 315, 'sage', 1, 0, true) }),
    diff('D1', 316, 482, 78, 78, 'recolor', 'The old crate turned sage.',
      { recolorObject: { index: 18, ink: 'sage' } }),
    diff('D2', 502, 507, 36, 40, 'omission', 'The spool of kite string is gone.',
      { removeObject: 20 }),
  ],
};
