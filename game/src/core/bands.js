export function bandForCy(cy) {
  return cy < 140 ? 'A' : cy < 280 ? 'B' : cy < 420 ? 'C' : 'D';
}

export function bandIndex(letter) {
  return 'ABCD'.indexOf(letter);
}

export class BandTracker {
  constructor(diffs) {
    this.members = new Map();
    this.totals = [0, 0, 0, 0];
    this.sealed = [0, 0, 0, 0];
    this.found = new Set();
    for (const diff of diffs) {
      const band = diff.band ?? bandForCy(diff.cy);
      this.members.set(diff.id, band);
      this.totals[bandIndex(band)]++;
    }
  }

  markSealed(diff) {
    const band = this.members.get(diff.id);
    if (!band || this.found.has(diff.id)) return null;
    this.found.add(diff.id);
    this.sealed[bandIndex(band)]++;
    return this.isPulled(band) ? band : null;
  }

  isPulled(band) {
    return this.totalIn(band) > 0 && this.sealedCount(band) === this.totalIn(band);
  }

  sealedCount(band) {
    return this.sealed[bandIndex(band)];
  }

  totalIn(band) {
    return this.totals[bandIndex(band)];
  }
}
