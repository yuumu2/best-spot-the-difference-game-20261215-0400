export function frontPct(elapsed, set, blots = 0, rewets = 0) {
  const front = elapsed * set.speed + 4 * blots - 15 * rewets;
  return Math.max(0, Math.min(100, front));
}

export function isWet(diff, front) {
  return diff.xPct > front;
}

export function dryClockSeconds(front, set) {
  return Math.ceil((100 - front) / set.speed);
}
