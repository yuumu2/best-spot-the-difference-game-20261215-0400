import { block } from './vessels.js';

export function drawCreature(ctx, obj, rng) {
  const { cut, line, oval, v, black, gold, paper, ink } = block(ctx, obj, rng);
  switch (obj.kind) {
    case 'gull':
      cut(v ? 'M-6 5Q-20 5 -25 -11Q-10 -8 1 -2L14 -20Q19 -5 8 5Z'
        : 'M-12 5L-22 -20Q-6 -15 1 -2Q10 -7 23 14Q5 12 -12 5Z', undefined, true);
      cut('M-23 6L-11 3Q0 5 10 -4Q19 -8 18 2Q7 13 -12 9L-22 13L-17 9Z', paper);
      cut('M18 -2L25 1L17 3Z', gold, false, 1.5);
      oval(14, -1, 1, 1, black);
      break;
    case 'fish':
      cut(v ? 'M-9 -4L0 -20L10 -7L6 4Z' : 'M-8 -6Q-6 -17 7 -13L12 0Z', gold);
      cut(v ? 'M-13 0L-24 -15L-21 1L-24 15Z' : 'M-11 0L-23 -9V10Z');
      cut(v ? 'M-15 0Q0 -28 23 0Q4 29 -15 0Z' : 'M-16 0Q4 -19 24 0Q3 20 -16 0Z', ink, true);
      line('M10 -6Q4 0 10 6M18 3L21 2', 2);
      oval(14, -2, 3, 3, paper, false, 1.5);
      oval(15, -2, 1, 1, black, false, 1);
      break;
    case 'cat':
      line(v ? 'M-6 14Q-25 18 -21 -9Q-18 -16 -14 -10' : 'M-6 15Q-23 25 -22 10', 6);
      oval(-4, v ? 9 : 5, v ? 15 : 11, v ? 10 : 15, ink, true);
      cut('M-5 -7L-6 -22L3 -16L12 -17L19 -23L19 -6Q9 6 -5 -7Z');
      line('M0 -10L4 -9M11 -9L15 -11', 2.5, paper);
      line('M6 -6H9M7 -5V-3M2 8V20H9M-9 19H-4', 3);
      break;
    case 'pigeon':
      line('M-5 10V20H0M5 11L8 19H13', 3);
      cut('M-22 13L-9 0Q1 -2 3 -13Q8 -23 16 -15L15 -4Q19 15 0 15L-9 11Z');
      cut(v ? 'M6 2Q-1 -17 -21 -21Q-18 9 6 2Z' : 'M5 2Q-5 -10 -21 8Q-4 15 5 2Z', ink, true);
      cut('M16 -14L23 -10L15 -9Z', gold);
      oval(11, -13, 2, 2, paper, false, 1);
      line('M4 -6L13 -4', 2, paper);
      break;
    case 'child':
      line(v ? 'M-4 9L-13 20H-8M4 9L14 17H18' : 'M-5 9V22H0M5 9V22H10', 4);
      line(v ? 'M-6 -2L-17 6M6 -2L17 -15' : 'M-6 -2L-14 9M7 -1L17 4', 5);
      cut('M-7 -5H7L11 12H-11Z', ink, true);
      oval(1, -10, 8, 8, paper);
      oval(5, -10, 1, 1, black);
      cut(v ? 'M-11 -15L-4 -24L9 -19L11 -15Z' : 'M-9 -15Q-8 -29 9 -20L10 -15Z', ink);
      line('M-13 -15H15', 3);
      break;
    case 'kite':
      line('M0 8C-2 25 25 26 20 12Q17 7 14 12', 2);
      cut('M4 17L1 22L11 16L10 23Z', gold, false, 1.5);
      cut(v ? 'M0 -24L20 -9L0 10L-20 -9Z' : 'M0 -24L14 -12L0 12L-14 -12Z', ink, true);
      cut(v ? 'M0 -24V-9H-20Z' : 'M0 -24V-12H-14Z', paper);
      cut(v ? 'M0 -9H20L0 10Z' : 'M0 -12H14L0 12Z', gold);
      break;
  }
}
