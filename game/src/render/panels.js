import { LAYOUT } from './layout.js';
import { INKS } from './carve.js';
import { drawScene } from './scene_renderer.js';
import { drawPaper } from './paper_texture.js';
import { drawSheen } from './dry_sheen.js';
import { drawSeal } from './seal_stamp.js';
import { drawBlot } from './blot_mark.js';
import { drawLoupeRing } from './loupe_ring.js';
import { loupeOffset } from '../core/loupe_hint.js';
import { stampScale } from '../util/easing.js';

const cache = new WeakMap();
function impression(scene, variant, panel) {
  if (!cache.has(scene)) cache.set(scene, {});
  const images = cache.get(scene);
  if (!images[variant]) {
    const canvas = document.createElement('canvas');
    canvas.width = panel.w;
    canvas.height = panel.h;
    const pen = canvas.getContext('2d');
    drawScene(pen, scene, variant);
    drawPaper(pen, 0, 0, panel.w, panel.h, scene.id, true);
    images[variant] = canvas;
  }
  return images[variant];
}

export function drawPanels(ctx, session, view = {}) {
  const { scene } = session;
  for (const proof of [false, true]) {
    const panel = proof ? LAYOUT.rightPanel : LAYOUT.leftPanel;
    const { x, y, w, h } = panel;
    ctx.save();
    ctx.fillStyle = proof ? INKS.vermilion : INKS.indigo;
    ctx.fillRect(x, y - 19, w, 19);
    ctx.font = 'bold 12px sans-serif';
    ctx.fillStyle = INKS.cream;
    ctx.textAlign = 'center';
    ctx.fillText(proof ? 'SECOND PROOF · WET' : 'MASTER PROOF', x + w/2, y - 5);
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.drawImage(impression(scene, proof ? 'proof' : 'master', panel), x, y);
    if (proof) {
      drawSheen(ctx, panel, session.front(), {
        phase: session.finished ? 'results' : 'play',
        rewetMarks: session.rewets, lampSeed: session.elapsed,
      });
    } else {
      ctx.fillStyle = INKS.ochre;
      ctx.fillRect(x + w * session.front()/100 - 2, y, 4, 10);
    }
    ctx.translate(x, y);
    for (const blot of session.blotMarks) {
      drawBlot(ctx, blot.x, blot.y, view.blotFadeOverride ?? 1 - (session.elapsed - blot.t)/8);
    }
    for (const diff of scene.diffs) {
      const seal = session.found.get(diff.id);
      if (seal) {
        const scale = view.midStampId === diff.id ? stampScale(view.stampT ?? .18) : 1;
        drawSeal(ctx, diff.cx, diff.cy, { number: seal.order, kind: seal.kind, scale });
      }
      if (session.loupeTargetId === diff.id) {
        const { dx, dy } = loupeOffset(diff);
        drawLoupeRing(ctx, diff.cx + dx, diff.cy + dy);
      } else if (session.finished && !seal) {
        ctx.save();
        ctx.strokeStyle = INKS.soot;
        ctx.setLineDash([3, 5]);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(diff.cx, diff.cy, 34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();
  }
}
