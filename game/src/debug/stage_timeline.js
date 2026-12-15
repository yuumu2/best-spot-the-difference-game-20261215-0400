import { Session } from '../core/session.js';
import { SCENES } from '../scenes/registry.js';

const checkpoints = [
  null,
  [61, 280, 1820, 5, 71],
  [23, 85, 1625, 12, 64],
  [38, 200, 1740, 9, 67],
  [93, 498, 2038, 0, 76],
];

const events = [
  [6, 'D1'], [11, 'B1'], [17, 'blot', 300, 200], [22, 'A2'],
  [27, 'B2'], [33, 'B3'], [38, 'B4'], [44, 'C1'], [49, 'C2'],
  [52, 'rewet'], [55, 'C3'], [58, 'A3'], [60, 'loupe', 'D2'],
  [64, 'D2'], [70, 'A4'], [74, 'D3'], [81, 'blot', 150, 300],
  [86, 'A1'], [90, 'loupe', 'C4'], [93, 'C4'],
];

function fail(message) {
  if (typeof document !== 'undefined') document.title = 'STAGE ASSERT FAILED';
  throw new Error(message);
}

export function buildStagedSession(shot) {
  if (!checkpoints[shot]) fail('Invalid proof number ' + shot);
  const [t, ...expected] = checkpoints[shot];
  const session = new Session(SCENES[6], {
    runTotal: 1540, editionFound: 61, bankedInk: 1, sceneIndex: 6,
  });
  const clock = Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
  const view = { tag: 'PROOF ' + shot + ' OF 4 · ' + clock, tagT: t };
  for (const [time, action, a, b] of events) {
    if (time > t) break;
    session.elapsed = time;
    if (action === 'blot') session.blotAt(a, b);
    else if (action === 'rewet') {
      if (!session.useRewet()) fail('Re-wet failed at ' + time);
    } else if (action === 'loupe') {
      if (!session.useLoupe() || session.loupeTargetId !== a) fail('Expected loupe on ' + a);
    } else {
      const hit = session.sealById(action);
      if (!hit) fail('Missing find ' + action);
      if (time === 38 && t === 38) {
        if (hit.pulled !== 'B' || !hit.pullAddedInk) fail('Expected band B and one ink drop');
        view.pullBanner = { band: hit.pulled, addedInk: hit.pullAddedInk };
      }
    }
  }
  session.elapsed = t;
  if (t === 23) view.midStampId = 'A2';
  const score = t === 93 ? session.finish().sceneTotal : session.ledger.baseScore();
  const actual = [score, session.runTotal, session.leftCount(), session.editionFound];
  if (actual.some((value, i) => value !== expected[i])) {
    fail('Proof ' + shot + ' expected ' + expected.join('/') + ', got ' + actual.join('/'));
  }
  return { session, view };
}
