export function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

export function easeInOut(t) {
  return t * t * (3 - 2 * t);
}

export function stampScale(t) {
  const impact = 0.6;
  return t < impact
    ? 1.25 - 0.3 * easeInOut(t / impact)
    : 0.95 + 0.05 * easeInOut((t - impact) / (1 - impact));
}
