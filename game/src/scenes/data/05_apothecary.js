const object = (kind, x, y, ink, scale = 1, variant = 0, flip = false) =>
  ({ kind, variant, x, y, scale, ink, flip });
const objects = [
  object('plant', 68, 71, 'sage', 1.5),
  object('cabinet', 179, 75, 'ochre', 1.95),
  object('lamp', 291, 71, 'indigo', 1.3, 1),
  object('cabinet', 431, 75, 'sage', 1.95, 1),
  object('plant', 546, 71, 'ochre', 1.5, 1, true),
  object('book', 79, 207, 'indigo', 1.5, 1),
  object('cup', 164, 225, 'sage', 1.05),
  object('plant', 445, 203, 'sage', 1.9, 1),
  object('key', 548, 198, 'ochre', 1.15),
  object('cabinet', 77, 344, 'indigo', 1.95),
  object('drum', 185, 346, 'sage', 1.35),
  object('book', 285, 315, 'ochre', .95),
  object('desk', 284, 379, 'sage', 1.7, 1),
  object('cup', 389, 356, 'indigo', 1.15, 1, true),
  object('cabinet', 531, 344, 'ochre', 1.95, 1),
  object('basket', 68, 489, 'sage', 1.5, 1),
  object('spool', 154, 473, 'indigo', 1.15),
  object('shell', 223, 506, 'ochre', .88, 1),
  object('plant', 313, 480, 'indigo', 1.75),
  object('basket', 413, 491, 'ochre', 1.35),
  object('label', 494, 513, 'sage', .85),
  object('cat', 553, 468, 'sage', 1.15, 1, true),
];

function diff(id, cx, cy, w, h, type, line, apply) {
  return { id, band: id[0], xPct: Math.round(cx / 616 * 100), cx, cy, w, h,
    bounds: { x: cx - w/2, y: cy - h/2, w, h }, type, line, apply,
    ...(apply.countField ? { drawnW: apply.drawnW } : {}) };
}

export default {
  id: '05_apothecary', name: "Botanist's Cabinet", setIndex: 1,
  field: 'labels', dominantInk: 'sage', objects,
  diffs: [
    diff('A1', 179, 75, 86, 90, 'recut', 'The top left cabinet gained sloping shoulders.',
      { recutObject: { index: 1, variant: 1 } }),
    diff('A2', 279, 71, 78, 62, 'shift', 'The reading lamp moved to the left.',
      { shiftObject: { index: 2, dx: -24, dy: 0 } }),
    diff('A3', 352, 102, 38, 38, 'addition', 'A key appeared below the lamp shade.',
      { addObject: object('key', 352, 102, 'indigo', .8, 1) }),
    diff('B1', 79, 207, 72, 64, 'recolor', 'The open herbarium turned sage.',
      { recolorObject: { index: 5, ink: 'sage' } }),
    diff('B2', 300, 198, 136, 28, 'count', 'The row of five specimen labels now holds four.',
      { countField: { field: 'labels', cellIndex: 0, base: 5, delta: -1 }, drawnW: 22 }),
    diff('B3', 548, 198, 56, 54, 'omission', 'The round key beside the plant is missing.',
      { removeObject: 8 }),
    diff('C1', 185, 346, 64, 64, 'flip', 'The drum emblem now points left.',
      { flipObject: 10 }),
    diff('C2', 353, 309, 36, 36, 'addition', 'A shell appeared beside the closed book.',
      { addObject: object('shell', 353, 309, 'ochre', .75) }),
    diff('C3', 401, 356, 80, 46, 'shift', 'The blue cup slid toward the right cabinet.',
      { shiftObject: { index: 13, dx: 24, dy: 0 } }),
    diff('D1', 154, 473, 46, 54, 'omission', 'The spool beside the basket is gone.',
      { removeObject: 16 }),
    diff('D2', 313, 480, 82, 84, 'recut', 'The blue plant grew broad leaves.',
      { recutObject: { index: 18, variant: 1 } }),
    diff('D3', 413, 491, 64, 60, 'recolor', 'The basket beside the loose label turned indigo.',
      { recolorObject: { index: 19, ink: 'indigo' } }),
  ],
};
