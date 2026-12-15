import { INKS, hatch } from '../carve.js';

// Local block coordinates, with the origin at the centre of the impression.
export function block(ctx, obj, rng) {
  const { cream: paper, soot: black, ochre: gold } = INKS;
  const ink = INKS[obj.ink] ?? obj.ink ?? INKS.indigo;
  const v = Number(obj.variant ?? 0) % 2;
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.strokeStyle = black;
  const weight = 2.3 + rng() * 0.45;
  function cut(d, fill = ink, shade = false, width = weight) {
    const path = new Path2D(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    if (shade) {
      ctx.save();
      ctx.clip(path);
      ctx.globalAlpha *= 0.55;
      hatch(ctx, -31, -31, 62, 62, paper, rng, 6);
      ctx.restore();
    }
    ctx.lineWidth = width;
    ctx.stroke(path);
  }
  function line(d, width = weight, color = black) {
    ctx.strokeStyle = color;
    cut(d, null, false, width);
    ctx.strokeStyle = black;
  }
  function oval(x, y, rx, ry, fill = ink, shade = false, width = weight) {
    cut('M' + (x-rx) + ' ' + y + 'a' + rx + ' ' + ry + ' 0 1 0 ' + 2*rx +
      ' 0a' + rx + ' ' + ry + ' 0 1 0 ' + -2*rx + ' 0Z', fill, shade, width);
  }
  return { cut, line, oval, ink, paper, black, gold, v };
}

export function drawVessel(ctx, obj, rng) {
  const { cut, line, oval, paper, black, gold, v } = block(ctx, obj, rng);
  switch (obj.kind) {
    case 'boat':
    case 'sailboat':
      line('M-4 12V-24M-16 7H17', 3);
      cut(v ? 'M-2 -20L16 -14L20 5H-2Z' : 'M-2 -22Q13 -12 18 5H-2Z', undefined, true);
      if (obj.kind === 'sailboat') cut('M-7 -16L-21 5H-7Z', paper);
      else cut('M-19 10V1H-8V10Z', gold);
      cut(v ? 'M-23 9H24L13 22H-17Z' : 'M-24 9Q0 13 24 7Q18 23 -13 21Z');
      line('M-14 15H13', 2, paper);
      oval(15, 12, 1.4, 1.4, gold, false, 1);
      break;
    case 'net': {
      const edge = v ? 'M-23 -20L21 -14L10 22L-14 18Z' : 'M-22 -19H22L20 20H-22Z';
      cut(edge, paper);
      ctx.save();
      ctx.clip(new Path2D(edge));
      for (let x = -60; x <= 60; x += 9) {
        line('M' + x + ' -22l40 44M' + x + ' -22l-40 44', 1.2);
      }
      ctx.restore();
      cut('M-8 3L-17 -4V11L-8 6Q5 16 16 2Q6 -9 -8 3Z');
      oval(9, 2, 1.6, 1.6, black, false, 1);
      for (const x of [-18, -5, 9]) oval(x, v ? -17 + x/8 : -19, 3, 3, gold);
      break;
    }
    case 'oar':
      cut('M-21 18L15 -21L19 -17L-17 22Z', gold);
      cut(v ? 'M2 -10L12 -24L24 -14L10 0Z' : 'M1 -7Q15 -31 22 -20Q28 -11 9 0Z', undefined, true);
      line('M-22 15L-14 23', 4);
      break;
  }
}
