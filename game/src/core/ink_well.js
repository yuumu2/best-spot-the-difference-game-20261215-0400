import { RATES } from '../config/rates.js';

export class InkWell {
  constructor(banked = 0) {
    this.drops = Math.min(RATES.INK_MAX, RATES.INK_START + banked);
  }

  spend(n = 1) {
    if (!Number.isInteger(n) || n < 0 || n > this.drops) return false;
    this.drops -= n;
    return true;
  }

  addDrop() {
    if (this.drops >= RATES.INK_MAX) return false;
    this.drops++;
    return true;
  }

  pull() {
    return this.addDrop();
  }

  cashValue() {
    return this.drops * RATES.INK_CASH;
  }
}
