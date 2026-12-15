import { SCENES } from '../game/src/scenes/registry.js';
import { buildStagedSession } from '../game/src/debug/stage_timeline.js';

const types = ['omission', 'addition', 'recolor', 'recut', 'shift', 'count', 'flip'];
const rows = [[3,2,3,1,1,0,0], [2,2,2,2,2,1,1], [1,2,2,3,3,2,2]];
const splits = [[3,2,3,2], [3,3,3,3], [4,4,4,3]];
const harbor = {
  A1: 12, A2: 38, A3: 61, A4: 84,
  B1: 22, B2: 47, B3: 70, B4: 91,
  C1: 9, C2: 33, C3: 56, C4: 78,
  D1: 27, D2: 52, D3: 88,
};
let failures = 0;
function check(ok, message) {
  if (!ok) {
    failures++;
    console.error('FAIL ' + message);
  }
}
function checkRow(actual, expected, label) {
  check(actual.join() === expected.join(), label + ' expected ' + expected + ', got ' + actual);
}
function census(diffs) {
  return types.map(type => diffs.filter(d => d.type === type).length);
}

check(SCENES.length === 9, 'Expected nine scenes');
for (const [index, scene] of SCENES.entries()) {
  const before = failures;
  const set = Math.floor(index / 3);
  const min = [28, 20, 14][set];
  const { name, diffs } = scene;
  check(scene.setIndex === set, name + ' set index');
  check(diffs.length === [10,12,15][set], name + ' difference count');
  checkRow(census(diffs), rows[set], name + ' types');
  checkRow([...'ABCD'].map(b => diffs.filter(d => d.band === b).length), splits[set], name + ' bands');
  check(new Set(diffs.map(d => d.id)).size === diffs.length, name + ' duplicate IDs');
  for (const [i, d] of diffs.entries()) {
    const label = name + ' ' + d.id;
    const { cx, cy, w, h, bounds } = d;
    check(d.band === 'ABCD'[Math.floor(cy / 140)], label + ' band');
    check(Math.abs(d.xPct - Math.round(cx / 616 * 100)) <= 1, label + ' xPct');
    check(w >= min && h >= min, label + ' minimum dimensions');
    check(bounds.x === cx - w/2 && bounds.y === cy - h/2 &&
      bounds.w === w && bounds.h === h, label + ' hit bounds');
    check(cx - w/2 >= 24 && cy - h/2 >= 24 && cx + w/2 <= 592 && cy + h/2 <= 536,
      label + ' edge clearance');
    if (d.type === 'count') {
      check(d.apply.countField && d.apply.drawnW >= min && d.drawnW === d.apply.drawnW,
        label + ' count width');
    }
    for (const other of diffs.slice(0, i)) {
      check(Math.hypot(cx - other.cx, cy - other.cy) >= 48, label + ' too close to ' + other.id);
    }
    if (index === 6) {
      check(Object.hasOwn(harbor, d.id) && harbor[d.id] === d.xPct && d.id[0] === d.band,
        label + ' Harbor placement');
    }
  }
  if (before === failures) console.log('PASS', name, diffs.length, 'differences');
}

const all = SCENES.flatMap(scene => scene.diffs);
const totals = census(all);
const beforeTotals = failures;
check(all.length === 111, 'Expected 111 differences, got ' + all.length);
checkRow(totals, [18,18,21,18,18,9,9], 'Grand totals');
if (beforeTotals === failures) console.log('PASS edition', all.length, 'types', totals.join('/'));

for (const shot of [1, 2, 3, 4]) {
  try {
    const { session } = buildStagedSession(shot);
    console.log('PASS proof', shot, [session.sceneTotal ?? session.ledger.baseScore(),
      session.runTotal, session.leftCount(), session.editionFound].join('/'));
  } catch (error) {
    check(false, 'proof ' + shot + ' ' + error.message);
  }
}
console.log(failures ? 'FAIL census, errors ' + failures : 'PASS census');
process.exitCode = failures ? 1 : 0;
