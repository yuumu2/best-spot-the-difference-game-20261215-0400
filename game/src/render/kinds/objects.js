import { block } from './vessels.js';

export function drawObject(ctx, obj, rng) {
  const { cut, line, oval, ink, gold, black, paper, v } = block(ctx, obj, rng);
  switch (obj.kind) {
    case 'lantern':
      line('M-6 -15Q-3 -31 6 -15M0 15V24M-4 22L3 19', 3);
      if (v) cut('M-10 -16H10L17 -3L10 16H-10L-17 -3Z', ink, true);
      else oval(0, 0, 16, 18, ink, true);
      line('M-10 -16H10M-10 16H10', 5);
      line('M-6 -11Q-12 -2 -6 9', 3, paper);
      break;
    case 'moon':
      if (v) cut('M10 -20A22 22 0 1 0 14 17Q-19 7 10 -20Z', ink, true);
      else oval(0, 0, 22, 22);
      oval(-11, 5, 5, 4, paper, false, 1.5);
      oval(-9, -8, 3, 3, gold, false, 1.5);
      oval(-2, 14, 2, 2, paper, false, 1);
      break;
    case 'flag':
      line('M-16 23V-21', 4);
      oval(-16, -21, 3, 3, gold);
      cut(v ? 'M-15 -18H23L11 -7L23 4H-15Z' : 'M-15 -18Q0 -23 23 -9L-15 5Z', ink, true);
      line('M-10 -14V-3', 3, paper);
      break;
    case 'rope': {
      const d = v ? 'M-21 22Q14 14 21 -22' : 'M-21 22L21 -22';
      line(d, 7);
      line(d, 4, ink);
      ctx.setLineDash([2, 6]);
      line(d, 3, paper);
      ctx.setLineDash([]);
      break;
    }
    case 'basket':
      line(v ? 'M-15 0L0 -22L15 0' : 'M-15 0C-15 -27 15 -27 15 0', 4);
      cut(v ? 'M-22 -3H22L14 19H-14Z' : 'M-21 -3H21Q18 22 0 20Q-18 22 -21 -3Z', ink, true);
      line('M-22 -2H22M-16 8H16', 3);
      cut('M-13 -5L-7 -10L-3 -4Z', gold);
      break;
    case 'drum':
      if (v) cut('M-10 -21H10L21 -10V10L10 21H-10L-21 10V-10Z', ink, true);
      else oval(0, 0, 22, 22, ink, true);
      oval(0, 0, 17, 17);
      cut('M-12 -5H1V-12L13 0L1 12V5H-12Z', paper, false, 2);
      break;
    case 'gear': {
      const n = v ? 6 : 10;
      ctx.save();
      for (let i = 0; i < n; i++) {
        cut(v ? 'M-6 -14V-24H6V-14Z' : 'M-4 -13V-23H4V-13Z');
        ctx.rotate(2 * Math.PI / n);
      }
      ctx.restore();
      oval(0, 0, 17, 17, ink, true);
      oval(0, 0, 7, 7, paper);
      oval(-10, -6, 2, 2, black, false, 1);
      break;
    }
    case 'plant':
      cut('M-14 4H14L10 22H-10Z', gold, true);
      line('M0 4V-14M-15 5H15', 3);
      cut(v ? 'M0 1Q-27 4 -20 -17Q-5 -16 0 1ZM1 -3Q1 -22 21 -20Q22 -2 1 -3Z'
        : 'M0 1L-22 -10L-6 -8L-4 -23L5 -6L19 -13L10 0Z', ink, true);
      break;
    case 'book':
      cut(v ? 'M-22 -15Q-11 -20 0 -13Q11 -20 22 -15V17Q9 13 0 20Q-10 13 -22 17Z'
        : 'M-17 -21H14L18 -17V21H-17Z', ink, true);
      line(v ? 'M0 -13V19' : 'M-11 -20V20', 3);
      line(v ? 'M5 -6L16 -8M5 1L16 -1' : 'M-5 -10H10M-5 -4H7', 3, paper);
      break;
    case 'lamp':
      line('M-11 21H12M0 20L7 6L0 -8', 5);
      oval(0, -3, 6, 7, gold);
      cut(v ? 'M-19 -5Q-16 -25 0 -22Q16 -20 18 -5Z' : 'M-10 -22H10L20 -4H-20Z', ink, true);
      line('M-12 -3V9', 1.8);
      oval(-12, 9, 2, 2, gold);
      break;
    case 'crate':
      cut(v ? 'M-22 -14H22V15H-22Z' : 'M-20 -20H20V20H-20Z', ink, true);
      line(v ? 'M-19 12L19 -11' : 'M-17 17L17 -17M-17 -17L17 17', 5, paper);
      line('M-15 -9H-8', 3);
      break;
    case 'barrel':
      cut(v ? 'M-18 -15H18V17Q0 23 -18 17Z' : 'M-14 -18H14Q23 0 14 18Q0 24 -14 18Q-23 0 -14 -18Z', ink, true);
      oval(0, v ? -15 : -18, v ? 18 : 14, 4, gold);
      line('M-17 -8Q0 -4 17 -8M-17 10Q0 14 17 10', 4);
      oval(-7, 2, 3, 3, paper);
      break;
    case 'sign':
      line('M-4 23V-19', 5);
      cut(v ? 'M-22 -16H22V8H-22L-15 -4Z' : 'M-22 -16H11L23 -4L11 8H-22Z', ink, true);
      line('M-10 -8H9M-10 0H4', 3, paper);
      break;
    case 'letterR':
    case 'letterP':
    case 'letter': {
      const p = obj.kind === 'letterP' || (obj.kind === 'letter' && v);
      cut('M-18 -22H18V22H-18Z', ink, true);
      const face = ink === paper ? black : paper;
      line('M-8 14V-14H1C15 -14 15 1 1 1H-8', 5, face);
      if (!p) line('M0 1L11 14', 5, face);
      break;
    }
  }
}
