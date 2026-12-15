import { Session } from './core/session.js';
import { SCENES } from './scenes/registry.js';
import { buildStagedSession } from './debug/stage_timeline.js';
import { attachPointer, BUTTONS, contains } from './input/pointer.js';
import { drawHeader } from './render/hud_header.js';
import { drawPanels } from './render/panels.js';
import { drawFooter } from './render/census_footer.js';
import { drawErrata } from './render/story_strip.js';
import { drawResults } from './render/results_strip.js';
import { INKS } from './render/carve.js';
import * as sfx from './audio/sfx.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const shot = Number(new URLSearchParams(location.search).get('shot'));

function render(session, view) {
  ctx.fillStyle = INKS.soot;
  ctx.fillRect(0, 0, 1280, 720);
  drawHeader(ctx, session, view);
  drawPanels(ctx, session, view);
  if (session.finished) {
    drawErrata(ctx, session, { x: 0, y: 620, w: 700, h: 100 });
    drawResults(ctx, session, { x: 700, y: 620, w: 580, h: 100 });
  } else drawFooter(ctx, session, view);
}

function title(session) {
  render(session, {});
  ctx.save();
  ctx.fillStyle = 'rgba(38,34,30,.73)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = INKS.cream;
  ctx.fillRect(285, 205, 710, 310);
  ctx.strokeStyle = INKS.indigo;
  ctx.lineWidth = 3;
  ctx.strokeRect(295, 215, 690, 290);
  ctx.textAlign = 'center';
  ctx.fillStyle = INKS.indigo;
  ctx.font = 'bold 66px Georgia, serif';
  ctx.fillText('SECOND PROOF', 640, 302);
  ctx.fillStyle = INKS.soot;
  ctx.font = '21px Georgia, serif';
  ctx.fillText('Tap a difference on either print to seal it.', 640, 351);
  ctx.fillText('Beat the drying line for triple points. A miss costs 5.', 640, 385);
  ctx.fillStyle = INKS.vermilion;
  ctx.fillRect(488, 417, 304, 56);
  ctx.fillStyle = INKS.cream;
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('START THE EDITION', 640, 452);
  ctx.restore();
}

function live() {
  let session = new Session(SCENES[0]);
  let mode = 'title';
  let view = {};
  let previous = null;
  let stampAt = 0;
  let pullAt = 0;
  title(session);

  function start(index, previousResult = {}) {
    session = new Session(SCENES[index], {
      sceneIndex: index, isFinal: index === SCENES.length - 1,
      runTotal: previousResult.runTotal, editionFound: previousResult.editionFound,
      bankedInk: previousResult.banked,
    });
    previous = null;
    view = {};
    mode = 'play';
    render(session, view);
  }

  function controls(x, y) {
    if (mode === 'title') {
      sfx.ensureCtx();
      start(0);
    } else if (mode === 'results') {
      if (!contains(BUTTONS.next, x, y)) return;
      if (session.isFinal) {
        mode = 'title';
        session = new Session(SCENES[0]);
        title(session);
      } else start(session.sceneIndex + 1, session.finish());
    } else if (!session.finished) {
      if (contains(BUTTONS.loupe, x, y)) session.useLoupe();
      if (contains(BUTTONS.rewet, x, y) && session.useRewet()) sfx.roll();
    }
  }

  attachPointer(canvas, (x, y) => {
    if (mode === 'title') return controls(0, 0);
    if (mode !== 'play' || session.finished) return;
    const hit = session.click(x, y);
    if (hit.kind === 'blot') return sfx.hiss();
    if (hit.kind === 'wet') sfx.thup();
    else sfx.tick();
    view.midStampId = hit.diff.id;
    stampAt = session.elapsed;
    if (hit.pulled) {
      view.pullBanner = { band: hit.pulled, addedInk: hit.pullAddedInk };
      pullAt = session.elapsed;
      sfx.chime();
    }
  }, controls);

  document.addEventListener('visibilitychange', () => { previous = null; });
  function frame(now) {
    if (mode === 'play' && !document.hidden) {
      const dt = previous === null ? 0 : Math.min(.1, (now - previous) / 1000);
      previous = now;
      session.tick(dt);
      view.stampT = Math.min(1, (session.elapsed - stampAt) / .16);
      if (view.stampT >= 1) delete view.midStampId;
      if (session.elapsed - pullAt > 1.8) delete view.pullBanner;
      if (session.finished) {
        session.finish();
        mode = 'results';
        view = {};
      }
      render(session, view);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if ([1, 2, 3, 4].includes(shot)) {
  const { session, view } = buildStagedSession(shot);
  render(session, view);
} else live();
