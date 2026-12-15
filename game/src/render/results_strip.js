import { INKS } from './carve.js';
import { BUTTONS } from '../input/pointer.js';

export function drawResults(ctx, session, area) {
  const { x, y, w, h } = area;
  const { banked, cashed, cashPts, wetLeftBonus, sceneTotal } = session.finish();
  const base = session.ledger.baseScore();
  const ledger = base + ' → +' + wetLeftBonus + ' WET-LEFT = ' + (base + wetLeftBonus)
    + ' → +' + cashPts + ' CASH = ' + sceneTotal;
  const button = BUTTONS.next;
  const width = button.x - x - 24;
  ctx.save();
  ctx.fillStyle = INKS.cream;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = INKS.vermilion;
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText(session.isComplete() ? 'PULLED CLEAN' : 'PRINT FIXED', x + 12, y + 26, width);
  ctx.fillStyle = INKS.soot;
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(ledger, x + 12, y + 54, width);
  ctx.font = 'bold 14px sans-serif';
  const allocation = session.isFinal ? 'CASH ALL ' + cashed : 'BANK ' + banked + ' · CASH ' + cashed;
  ctx.fillText(allocation + '     EDITION ' + session.editionFound + ' / 111', x + 12, y + 79, width);
  ctx.fillStyle = INKS.indigo;
  ctx.fillRect(button.x, button.y, button.w, button.h);
  ctx.fillStyle = INKS.cream;
  ctx.textAlign = 'center';
  ctx.font = 'bold 19px sans-serif';
  ctx.fillText('NEXT', button.x + button.w/2, button.y + 39);
  ctx.restore();
}
