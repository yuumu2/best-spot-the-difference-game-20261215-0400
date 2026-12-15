import { INKS, hatch } from './carve.js';

function curve(ctx, x, y, mx, my, endX, endY) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(mx, my, endX, endY);
  ctx.stroke();
}

function grid(ctx, w, h, stagger, draw) {
  for (let row = 0; row * h < 560 + h; row++) {
    const offset = stagger && row % 2 ? -w / 2 : 0;
    for (let x = offset; x < 616 + w; x += w) draw(x, row * h);
  }
}

export function drawField(ctx, scene, rng) {
  const type = scene.field.type ?? scene.field;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 616, 560);
  ctx.clip();
  ctx.fillStyle = INKS.cream;
  ctx.fillRect(0, 0, 616, 560);
  ctx.globalAlpha = 0.32;
  ctx.strokeStyle = INKS.indigo;
  ctx.fillStyle = INKS.ochre;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  switch (type) {
    case 'scales':
      grid(ctx, 44, 15, true, (x, y) => {
        curve(ctx, x, y, x + 22, y + 30, x + 44, y);
        curve(ctx, x + 9, y, x + 22, y + 17, x + 35, y);
      });
      break;
    case 'glazing':
      ctx.strokeStyle = INKS.sage;
      ctx.lineWidth = 4;
      grid(ctx, 77, 80, false, (x, y) => {
        ctx.strokeRect(x, y, 77, 80);
        hatch(ctx, x + 6, y + 6, 22, 18, 'sage', rng, 7);
      });
      break;
    case 'feathers':
      ctx.strokeStyle = INKS.sage;
      grid(ctx, 38, 44, true, (x, y) => {
        curve(ctx, x, y + 44, x + 8, y + 16, x + 26, y);
        for (let i = 0; i < 5; i++) {
          const a = x + 24 - i * 4;
          const b = y + 5 + i * 7;
          curve(ctx, a - 7, b - 7, a - 10, b + 10, a + 11, b - 3);
        }
      });
      break;
    case 'wires':
      ctx.strokeStyle = INKS.soot;
      for (let i = 0; i < 13; i++) {
        const y = i * 48 - 60;
        const end = y + rng() * 180 - 90;
        for (const d of [0, 7]) curve(ctx, 0, y + d, 280, y + 115 + d, 616, end + d);
      }
      break;
    case 'labels':
      ctx.strokeStyle = INKS.soot;
      grid(ctx, 88, 56, false, (x, y) => {
        ctx.strokeRect(x + 2, y + 2, 84, 52);
        ctx.strokeRect(x + 20, y + 15, 48, 22);
        ctx.fillRect(x + 28, y + 24, 22 + rng() * 10, 4);
      });
      break;
    case 'gears':
      for (const y of [0, 544]) {
        for (let x = 0; x < 616; x += 28) ctx.fillRect(x, y, 16, 16);
      }
      for (const x of [0, 600]) {
        for (let y = 0; y < 560; y += 28) ctx.fillRect(x, y, 16, 16);
      }
      ctx.strokeRect(16, 16, 584, 528);
      break;
    case 'lanterns':
      for (let y = 0; y < 330; y += 84) {
        curve(ctx, 0, y, 308, y + 92, 616, y);
        for (let x = 28; x < 616; x += 56) {
          const t = x / 616;
          motif(ctx, 'lanterns', x, y + 184 * t * (1 - t) + 12, 16);
        }
      }
      for (let y = 374; y < 560; y += 12) {
        for (let x = -rng() * 70; x < 616; x += 70) {
          curve(ctx, x, y, x + 29, y + 7, x + 58, y);
        }
      }
      break;
    case 'lace':
      ctx.strokeStyle = INKS.sage;
      grid(ctx, 48, 48, true, (x, y) => {
        ctx.save();
        ctx.translate(x, y);
        for (let i = 0; i < 8; i++) {
          ctx.rotate(Math.PI / 4);
          ctx.beginPath();
          ctx.ellipse(13, 0, 11, 4, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      });
      break;
    case 'printshop':
      for (const inset of [24, 31, 58, 64]) {
        ctx.strokeRect(inset, inset, 616 - inset * 2, 560 - inset * 2);
      }
      hatch(ctx, 68, 68, 480, 424, 'ochre', rng, 13);
      ctx.fillRect(130, 140, 356, 280);
      ctx.strokeRect(140, 150, 336, 260);
      for (let y = 200; y < 375; y += 32) {
        curve(ctx, 154, y, 308, y - 90, 462, y + 18);
      }
      break;
  }
  ctx.restore();
}

function motif(ctx, field, x, y, w) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w / 20, w / 20);
  ctx.lineWidth = 2;
  ctx.strokeStyle = INKS.soot;
  ctx.fillStyle = INKS.ochre;
  if (/lantern/i.test(field)) {
    ctx.fillStyle = INKS.vermilion;
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INKS.soot;
    ctx.fillRect(-5, -14, 10, 4);
    ctx.fillRect(-5, 10, 10, 3);
    ctx.fillStyle = INKS.cream;
    ctx.fillRect(-5, -6, 2, 11);
  } else if (/tassel|lace/i.test(field)) {
    ctx.fillStyle = INKS.indigo;
    ctx.fillRect(-4, -11, 8, 7);
    for (let i = -2; i <= 2; i++) curve(ctx, 0, -5, i * 3, 1, i * 4, 10);
  } else if (/insulat|wire/i.test(field)) {
    ctx.fillStyle = INKS.sage;
    ctx.fillRect(-3, -11, 6, 22);
    for (const v of [-8, -2, 4]) ctx.fillRect(-10, v, 20, 4);
  } else if (/label|drawer/i.test(field)) {
    ctx.fillStyle = INKS.cream;
    ctx.fillRect(-9, -6, 18, 12);
    ctx.strokeRect(-9, -6, 18, 12);
    ctx.fillStyle = INKS.indigo;
    ctx.fillRect(-6, -1, 12, 2);
  } else {
    ctx.beginPath();
    ctx.moveTo(-9, 8);
    ctx.lineTo(-6, -8);
    ctx.lineTo(6, -8);
    ctx.lineTo(9, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export function drawCounts(ctx, scene, counts, variant) {
  ctx.save();
  ctx.strokeStyle = INKS.soot;
  ctx.lineWidth = 2;
  for (const row of counts.values()) {
    const { cx, cy, drawnW: w, masterCount, proofCount } = row;
    const field = row.field ?? scene.field.type ?? scene.field;
    const n = variant === 'proof' ? proofCount : masterCount;
    const step = w * 1.2;
    const half = Math.max(masterCount, proofCount) * step / 2;
    if (/lantern|tassel|lace/i.test(field)) {
      const y = cy - w * (/lantern/i.test(field) ? 0.7 : 0.55);
      curve(ctx, cx - half, y, cx, y, cx + half, y);
    }
    for (let i = 0; i < n; i++) {
      motif(ctx, field, cx + (i - (n - 1) / 2) * step, cy, w);
    }
  }
  ctx.restore();
}
