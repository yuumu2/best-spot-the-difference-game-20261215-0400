const object = (kind, x, y, ink, scale = 1, variant = 0, flip = false) =>
  ({ kind, variant, x, y, scale, ink, flip });
const objects = [
  object('gear', 78, 73, 'ochre', 1.7),
  object('key', 166, 87, 'indigo', .95),
  object('cabinet', 272, 73, 'sage', 1.85),
  object('lamp', 392, 78, 'ochre', 1.4),
  object('gear', 515, 72, 'indigo', 1.65, 1),
  object('tooth', 578, 108, 'sage', .6),
  object('book', 76, 204, 'sage', 1.4, 1),
  object('spool', 167, 222, 'ochre', 1.05),
  object('gear', 434, 202, 'sage', 1.9),
  object('drum', 544, 212, 'indigo', 1.5),
  object('lamp', 83, 339, 'indigo', 1.55, 1),
  object('cup', 175, 363, 'sage', 1.1),
  object('gear', 285, 319, 'ochre', 1.05, 1),
  object('desk', 285, 380, 'indigo', 1.8),
  object('crate', 524, 353, 'ochre', 1.8),
  object('key', 74, 482, 'sage', 1.15, 1),
  object('gear', 180, 485, 'indigo', 1.65),
  object('tooth', 256, 464, 'ochre', .8),
  object('tooth', 276, 510, 'sage', .7, 1),
  object('book', 356, 481, 'ochre', 1.4),
  object('spool', 448, 496, 'sage', 1.2, 1),
  object('cat', 549, 478, 'indigo', 1.5, 1, true),
];

function diff(id, cx, cy, w, h, type, line, apply) {
  return { id, band: id[0], xPct: Math.round(cx / 616 * 100), cx, cy, w, h,
    bounds: { x: cx - w/2, y: cy - h/2, w, h }, type, line, apply,
    ...(apply.countField ? { drawnW: apply.drawnW } : {}) };
}

export default {
  id: '06_clockwork', name: "Clockmaker's Bench", setIndex: 1,
  field: 'gears', dominantInk: 'ochre', objects,
  diffs: [
    diff('A1', 78, 73, 86, 86, 'recut', 'The top left wheel has six broad teeth.',
      { recutObject: { index: 0, variant: 1 } }),
    diff('A2', 166, 87, 48, 46, 'omission', 'The winding key beside the drawers is missing.',
      { removeObject: 1 }),
    diff('A3', 392, 78, 62, 70, 'recolor', 'The upper lamp shade turned sage.',
      { recolorObject: { index: 3, ink: 'sage' } }),
    diff('B1', 76, 193, 70, 84, 'shift', 'The open manual moved up the bench.',
      { shiftObject: { index: 6, dx: 0, dy: -22 } }),
    diff('B2', 300, 203, 132, 28, 'count', 'Five spare teeth now lie where four lay before.',
      { countField: { field: 'gear teeth', cellIndex: 0, base: 4, delta: 1 }, drawnW: 22 }),
    diff('B3', 544, 212, 72, 72, 'flip', 'The drum arrow now points left.',
      { flipObject: 9 }),
    diff('C1', 175, 363, 54, 46, 'omission', 'The tea cup is missing.',
      { removeObject: 11 }),
    diff('C2', 408, 337, 54, 54, 'addition', 'A winding key appeared beside the desk.',
      { addObject: object('key', 408, 337, 'indigo', 1.1) }),
    diff('C3', 524, 353, 78, 78, 'recut', 'The square crate became a low box.',
      { recutObject: { index: 14, variant: 1 } }),
    diff('D1', 180, 485, 84, 84, 'recolor', 'The lower wheel turned ochre.',
      { recolorObject: { index: 16, ink: 'ochre' } }),
    diff('D2', 367, 481, 78, 64, 'shift', 'The closed book slid right.',
      { shiftObject: { index: 19, dx: 22, dy: 0 } }),
    diff('D3', 473, 441, 32, 32, 'addition', 'A small wheel appeared above the spool.',
      { addObject: object('gear', 473, 441, 'ochre', .62, 1) }),
  ],
};
