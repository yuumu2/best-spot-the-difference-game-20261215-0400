export const SETS = [
  { name: 'First Pulls', drySeconds: 120, speed: 0.833, minDiff: 28,
    diffsPerScene: 10, bandSplit: [3, 2, 3, 2] },
  { name: 'The Edition', drySeconds: 110, speed: 0.909, minDiff: 20,
    diffsPerScene: 12, bandSplit: [3, 3, 3, 3] },
  { name: "Master's Block", drySeconds: 100, speed: 1.0, minDiff: 14,
    diffsPerScene: 15, bandSplit: [4, 4, 4, 3] },
];

export function setForScene(sceneIndex) {
  return SETS[Math.floor(sceneIndex / 3)];
}
