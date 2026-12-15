const object = (kind, x, y, ink, scale = 1, variant = 0, flip = false) =>
  ({ kind, variant, x, y, scale, ink, flip });
const objects = [
  object('plant', 70, 82, 'sage', 1.6, 1),
  object('lantern', 167, 58, 'ochre', 1.15),
  object('window', 310, 72, 'indigo', 1.8, 1),
  object('lantern', 452, 58, 'ochre', 1.15),
  object('plant', 549, 82, 'sage', 1.6, 0, true),
  object('shutter', 69, 199, 'sage', 1.6),
  object('plant', 170, 217, 'indigo', 1.45),
  object('pigeon', 245, 184, 'ochre', .9),
  object('sign', 335, 201, 'sage', 1.4),
  object('plant', 443, 214, 'sage', 1.8, 1),
  object('shutter', 548, 199, 'sage', 1.6, 0, true),
  object('basket', 74, 354, 'ochre', 1.5),
  object('book', 162, 335, 'sage', 1.1, 1),
  object('cup', 256, 317, 'indigo', 1.1),
  object('cup', 365, 317, 'ochre', 1.1, 1, true),
  object('desk', 310, 380, 'indigo', 1.85),
  object('lamp', 541, 339, 'sage', 1.7),
  object('plant', 65, 480, 'indigo', 1.7, 1),
  object('spool', 154, 505, 'ochre', .8),
  object('cat', 252, 480, 'sage', 1.5, 1, true),
  object('book', 440, 485, 'indigo', 1.45),
  object('plant', 551, 480, 'sage', 1.7),
];

function diff(id, cx, cy, w, h, type, line, apply) {
  return { id, band: id[0], xPct: Math.round(cx / 616 * 100), cx, cy, w, h,
    bounds: { x: cx - w/2, y: cy - h/2, w, h }, type, line, apply };
}

export default {
  id: '02_greenhouse', name: 'Greenhouse Tea', setIndex: 0,
  field: 'glazing', dominantInk: 'sage', objects,
  diffs: [
    diff('A1', 167, 58, 44, 60, 'omission', 'The left hanging lantern is missing.',
      { removeObject: 1 }),
    diff('A2', 310, 72, 82, 88, 'recolor', 'The arched glass turned ochre.',
      { recolorObject: { index: 2, ink: 'ochre' } }),
    diff('A3', 549, 82, 76, 76, 'recut', 'The pointed leaves at top right grew round.',
      { recutObject: { index: 4, variant: 1 } }),
    diff('B1', 245, 184, 44, 42, 'omission', 'The pigeon left the greenhouse.',
      { removeObject: 7 }),
    diff('B2', 443, 214, 82, 86, 'recolor', 'The broad leaves beside the shutter turned indigo.',
      { recolorObject: { index: 9, ink: 'indigo' } }),
    diff('C1', 162, 335, 54, 48, 'omission', 'The open book is missing.',
      { removeObject: 12 }),
    diff('C2', 377, 317, 76, 46, 'shift', 'The ochre teacup slid to the right.',
      { shiftObject: { index: 14, dx: 24, dy: 0 } }),
    diff('C3', 459, 373, 48, 48, 'addition', 'A little fern appeared below the lamp.',
      { addObject: object('plant', 459, 373, 'sage') }),
    diff('D1', 252, 480, 74, 74, 'recolor', 'The sleeping companion turned ochre.',
      { recolorObject: { index: 19, ink: 'ochre' } }),
    diff('D2', 355, 500, 48, 40, 'addition', 'A spare teacup appeared on the floor.',
      { addObject: object('cup', 355, 500, 'indigo', 1, 1) }),
  ],
};
