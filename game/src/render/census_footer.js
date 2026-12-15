import { BUTTONS } from '../input/pointer.js';
import { EDITION_TOTAL } from '../config/rates.js';
import { INKS } from './carve.js';

export function drawFooter(ctx, session, view = {}) {
  ctx.save();
  ctx.fillStyle = INKS.cream;
  ctx.fillRect(0, 628, 1280, 92);
  ctx.fillStyle = INKS.soot;
  ctx.font = 'bold 44px Georgia, serif';
  ctx.fillText(session.leftCount() + ' LEFT / ' + session.scene.diffs.length, 16, 676, 246);
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText('EDITION ' + session.editionFound + ' / ' + EDITION_TOTAL, 19, 704);
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('STILL MISSING', 279, 643);
  for (const [i, band] of [...'ABCD'].entries()) {
    const y = 657 + i * 17;
    ctx.fillStyle = INKS.soot;
    ctx.fillText(band, 280, y + 3);
    const diffs = session.scene.diffs.filter(diff => diff.band === band);
    diffs.forEach((diff, j) => {
      ctx.beginPath();
      ctx.arc(305 + j * 16, y - 1, 5, 0, Math.PI * 2);
      ctx.fillStyle = INKS.vermilion;
      ctx.strokeStyle = INKS.soot;
      ctx.lineWidth = 1.6;
      if (session.found.has(diff.id)) ctx.fill();
      else ctx.stroke();
    });
    if (view.pullBanner?.band === band) {
      ctx.fillStyle = INKS.indigo;
      ctx.fillText('PULL ' + band + ' +25' + (view.pullBanner.addedInk ? ' · +1 INK' : ''), 371, y + 3, 123);
    }
  }
  ctx.fillStyle = INKS.indigo;
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('FIND 10 · WET ×3 · PULL +25 · BLOT −5 · WET-LEFT ×2 · INK CASH +15', 502, 650, 532);
  ctx.fillStyle = INKS.soot;
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText(session.ledger.toString(), 502, 678, 532);
  ctx.fillStyle = INKS.vermilion;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(session.lastFoundLine, 502, 705, 532);
  const busy = session.loupeTargetId !== null;
  ctx.textAlign = 'center';
  for (const key of ['loupe', 'rewet']) {
    const { x, y, w, h } = BUTTONS[key];
    const loupe = key === 'loupe';
    ctx.fillStyle = !session.ink.drops || (loupe && busy) ? '#716e66' : INKS.indigo;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = INKS.cream;
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText(loupe ? 'LOUPE' : 'RE-WET', x + w/2, y + 26);
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(loupe ? (busy ? 'IN USE' : '1 INK') : '1 INK · −15%', x + w/2, y + 48);
  }
  ctx.restore();
}
