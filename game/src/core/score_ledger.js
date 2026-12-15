import { RATES } from '../config/rates.js';

const wetRate = RATES.FIND * RATES.WET_MULTIPLIER;

export class ScoreLedger {
  constructor() {
    this.counts = { wet: 0, dry: 0, pulls: 0, blots: 0 };
    this.wetLeftBonus = null;
  }

  addFind(kind) {
    if (kind !== 'wet' && kind !== 'dry') throw new RangeError('Expected wet or dry');
    this.counts[kind]++;
  }

  addPull() {
    this.counts.pulls++;
  }

  addBlot() {
    this.counts.blots++;
  }

  baseScore() {
    const { wet, dry, pulls, blots } = this.counts;
    return wet * wetRate + dry * RATES.FIND + pulls * RATES.PULL + blots * RATES.BLOT;
  }

  finish(front) {
    this.wetLeftBonus ??= Math.round((100 - front) * RATES.WET_LEFT_PER_PCT);
    return this.baseScore() + this.wetLeftBonus;
  }

  toString() {
    const { wet, dry, pulls, blots } = this.counts;
    return wet + 'W×' + wetRate + ' + ' + dry + 'D×' + RATES.FIND
      + ' + ' + pulls + 'P×' + RATES.PULL + ' − ' + blots + 'X×' + Math.abs(RATES.BLOT)
      + ' = ' + this.baseScore();
  }
}
