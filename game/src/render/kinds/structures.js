import { block } from './vessels.js';

export function drawStructure(ctx, obj, rng) {
  const { cut, line, oval, ink, gold, paper, black, v } = block(ctx, obj, rng);
  switch (obj.kind) {
    case 'house':
      cut('M-18 -6H18V21H-18Z', paper);
      cut('M8 -11V-21H14V-8Z');
      cut(v ? 'M-24 -5L-14 -20H13L24 -5Z' : 'M-24 -5L-3 -24L24 -5Z', ink, true);
      cut('M3 21V2H13V21Z');
      cut('M-13 1H-3V11H-13Z', gold);
      line('M-8 1V11M-13 6H-3', 1.5);
      break;
    case 'chimney':
      cut('M-12 22L-9 -5H10L13 22Z', ink, true);
      cut('M-14 -6H14V0H-14Z', paper);
      if (v) cut('M-15 -22H15V-6H-15Z');
      else oval(0, -14, 14, 9);
      line('M-7 -15H4M-8 7H10M2 7V14M-10 14H11', 2, paper);
      break;
    case 'shutter':
      cut(v ? 'M-16 22V-16L0 -23L16 -16V22Z' : 'M-17 -21H17V22H-17Z');
      for (let i = -12; i <= 12; i += 6) {
        line(v ? 'M' + i + ' -13v29' : 'M-12 ' + i + 'h24', 2.6, paper);
      }
      line('M-17 -11H-9M-17 13H-9', 4);
      break;
    case 'window':
      cut(v ? 'M-17 19V-6A17 17 0 0 1 17 -6V19Z' : 'M-17 -20H17V19H-17Z', ink, true);
      line('M0 -19V18M-16 -4H16', 3, paper);
      line('M-12 1L-6 -3M-12 8L-5 2', 2, paper);
      cut('M-21 18H21V23H-21Z', gold);
      break;
    case 'stall':
      line('M-18 -10V21M18 -10V21', 4);
      cut('M-21 6H21L18 21H-18Z', ink, true);
      for (const x of [-13, -5, 3]) oval(x, 2, 4, 4, gold);
      cut(v ? 'M-24 -6L-5 -23L24 -6V-1H-24Z'
        : 'M-24 -6L-18 -20H18L24 -6Q18 4 12 -6Q6 4 0 -6Q-6 4 -12 -6Q-18 4 -24 -6Z');
      line(v ? 'M-5 -19L-11 -6M-2 -18L9 -6' : 'M-9 -18L-12 -7M0 -18V-7M9 -18L12 -7', 4, paper);
      break;
    case 'cabinet':
      cut(v ? 'M-21 21V-14L-14 -22H14L21 -14V21Z' : 'M-18 -21H18V21H-18Z', ink, true);
      for (const y of [-14, -3, 8]) {
        cut('M-14 ' + y + 'h28v9h-28Z', paper, false, 1.8);
        line('M-5 ' + (y+4) + 'h6', 3);
      }
      break;
    case 'desk':
      line('M-18 0V21M18 0V21', 5);
      cut(v ? 'M-22 -3L-16 -20H16L22 -3V4H-22Z' : 'M-23 -9H23V2H-23Z', ink, true);
      cut('M2 2H19V15H2Z');
      line('M7 8H13', 3, paper);
      break;
    case 'tram':
      line('M-8 -14L2 -23L12 -15M2 -23H17');
      for (const x of [-13, 12]) oval(x, 17, 5, 5, black);
      cut(v ? 'M-23 16V-11Q0 -23 23 -11V16Z' : 'M-23 -14H18L23 -3V16H-23Z', ink, true);
      for (const x of [-19, -6, 7]) cut('M' + x + ' -9h10V2h-10Z', paper, false, 1.7);
      oval(16, 10, 3, 3, gold);
      line('M-18 9H6', 3, paper);
      break;
  }
}
