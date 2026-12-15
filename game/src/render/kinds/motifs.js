import { block } from './vessels.js';

export function drawMotif(ctx, obj, rng) {
  const { cut, line, oval, ink, gold, paper, v } = block(ctx, obj, rng);
  switch (obj.kind) {
    case 'star':
      cut(v ? 'M0 -24L6 -6L22 0L6 6L0 24L-6 6L-22 0L-6 -6Z'
        : 'M0 -23L6 -7L23 -6L10 5L14 22L0 12L-14 22L-10 5L-23 -6L-6 -7Z', ink, true);
      line('M-6 1L0 -6', 3, paper);
      break;
    case 'tassel':
      line('M0 -8C-19 -26 19 -26 0 -8', 3);
      cut(v ? 'M-6 -4L-18 20H18L6 -4Z' : 'M-5 -4Q-15 4 -11 22H11Q15 4 5 -4Z', ink, true);
      oval(0, -7, 8, 6, gold);
      line('M-4 4L-6 18M2 7V20', 2);
      break;
    case 'insulator':
      line('M0 -20V22H11', 5);
      for (const y of v ? [-13, 3] : [-17, -5, 7]) {
        ctx.save();
        ctx.translate(0, y);
        cut(v ? 'M-10 0H10L19 12H-19Z' : 'M-17 8Q-12 -9 12 0L17 8Z', ink, true);
        line('M-9 4H-3', 2, paper);
        ctx.restore();
      }
      break;
    case 'label':
      cut(v ? 'M-23 0L-12 -15H22V15H-12Z' : 'M-22 -14H22V14H-22Z', ink, true);
      oval(-13, 0, 3, 3, gold);
      line('M-4 -4H15M-4 4H8', 3, paper);
      break;
    case 'tooth':
      cut(v ? 'M-19 19L-5 -21H10L19 19Z' : 'M-18 19V6H-12V-20H12V6H18V19Z', ink, true);
      line('M-5 -12L-8 6', 3, paper);
      break;
    case 'shell':
      if (v) {
        cut('M-21 9C-28 -20 12 -30 20 -7Q28 13 0 19Z', ink, true);
        line('M-19 8C-4 23 21 6 10 -7C2 -16 -12 -6 -4 2L1 1', 3, paper);
      } else {
        cut('M-6 18L-22 -4Q-24 -15 -13 -14Q-4 -25 4 -17Q16 -21 17 -10Q27 -7 19 2L6 18Z');
        line('M-3 13L-13 -10M0 13L1 -13M4 13L14 -7', 2, paper);
      }
      break;
    case 'cup':
      line('M11 -10C28 -17 26 6 12 7', 5);
      cut(v ? 'M-20 -12H14Q15 15 -3 16Q-19 15 -20 -12Z'
        : 'M-17 -16H13L10 16H-14Z', ink, true);
      line('M-18 18H16M-10 -7V5', 3);
      break;
    case 'key':
      cut('M-10 -6L2 -10L23 11L14 20L9 15L13 11L9 7L5 11L1 7L5 3Z', ink, true);
      if (v) cut('M-22 -19H-2V1H-22Z');
      else oval(-11, -10, 12, 12);
      oval(-12, -11, 5, 5, paper);
      break;
    case 'spool':
      cut(v ? 'M-15 -16Q-4 0 -15 16H15Q4 0 15 -16Z' : 'M-13 -17H13V17H-13Z', ink, true);
      oval(0, -17, 18, 5, gold);
      oval(0, -17, 5, 2, paper);
      cut('M-18 15H18V21H-18Z', gold);
      line('M-8 2Q5 -8 12 3T23 8', 2);
      break;
  }
}
