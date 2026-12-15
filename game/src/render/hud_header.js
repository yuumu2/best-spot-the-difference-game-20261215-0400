import { INKS } from './carve.js';
import { RATES } from '../config/rates.js';
import { dryClockSeconds } from '../core/dry_front.js';

export function drawHeader(ctx, session, view = {}) {
  const front = session.front();
  const left = dryClockSeconds(front, session.set);
  const clock = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
  const score = session.sceneTotal ?? session.ledger.baseScore();
  ctx.save();
  ctx.fillStyle = INKS.soot;
  ctx.fillRect(0, 0, 1280, 60);
  ctx.fillStyle = INKS.cream;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('SECOND PROOF', 16, 28, 181);
  ctx.fillStyle = INKS.ochre;
  ctx.fillRect(211, 7, 163, 27);
  ctx.fillStyle = INKS.soot;
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(view.tag ?? 'SCENE ' + (session.sceneIndex + 1) + ' OF 9', 292, 25, 155);
  ctx.textAlign = 'left';
  ctx.fillStyle = INKS.cream;
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText(session.scene.name.toUpperCase(), 388, 26, 254);
  ctx.fillText('SCENE ' + score + ' · RUN ' + session.runTotal, 658, 26, 200);
  const drops = session.finished ? session.banked : session.ink.drops;
  for (let i = 0; i < RATES.INK_MAX; i++) {
    ctx.save();
    ctx.translate(876 + 21*i, 20);
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.bezierCurveTo(3, -5, 13, 9, 0, 10);
    ctx.bezierCurveTo(-13, 9, -3, -5, 0, -11);
    ctx.strokeStyle = INKS.cream;
    ctx.fillStyle = INKS.ochre;
    if (i < drops) ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#695f51';
  ctx.fillRect(983, 17, 115, 7);
  ctx.fillStyle = INKS.ochre;
  ctx.fillRect(983, 17, 115 * front/100, 7);
  ctx.fillStyle = INKS.cream;
  ctx.textAlign = 'right';
  ctx.fillText('DRY ' + Math.round(front) + '% · ' + clock, 1264, 26, 154);
  ctx.restore();
}
