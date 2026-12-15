import { RATES } from '../config/rates.js';
import { setForScene } from '../config/sets.js';
import { frontPct, isWet } from './dry_front.js';
import { ScoreLedger } from './score_ledger.js';
import { InkWell } from './ink_well.js';
import { BandTracker } from './bands.js';
import { pickLoupeTarget } from './loupe_hint.js';
import { hitDiff } from './hit_test.js';

export class Session {
  constructor(scene, opts = {}) {
    this.scene = scene;
    this.sceneIndex = opts.sceneIndex ?? 0;
    this.set = setForScene(this.sceneIndex);
    this.startTotal = opts.runTotal ?? 0;
    this.editionFound = opts.editionFound ?? 0;
    this.isFinal = opts.isFinal ?? false;
    this.elapsed = this.blots = this.rewets = 0;
    this.found = new Map();
    this.ledger = new ScoreLedger();
    this.ink = new InkWell(opts.bankedInk);
    this.bands = new BandTracker(scene.diffs);
    this.loupeTargetId = null;
    this.lastFoundLine = '';
    this.blotMarks = [];
    this.pullAddedInk = false;
    this.finished = false;
  }

  front() {
    return frontPct(this.elapsed, this.set, this.blots, this.rewets);
  }

  click(x, y) {
    if (this.finished) return null;
    const diff = hitDiff(this.scene.diffs, this.found, x, y);
    return diff ? this.sealById(diff.id) : this.blotAt(x, y);
  }

  get runTotal() {
    return this.startTotal + (this.sceneTotal ?? this.ledger.baseScore());
  }

  blotAt(x, y) {
    if (this.finished) return null;
    this.pullAddedInk = false;
    this.ledger.addBlot();
    this.blots++;
    this.lastBlot = { x, y, t: this.elapsed };
    this.blotMarks.push(this.lastBlot);
    if (this.front() >= 100) this.finish();
    return { kind: 'blot', ...this.lastBlot };
  }

  sealById(id) {
    if (this.finished || this.found.has(id)) return null;
    const diff = this.scene.diffs.find(item => item.id === id);
    if (!diff) return null;
    this.pullAddedInk = false;
    const kind = diff.id === this.loupeTargetId ? 'loupe'
      : isWet(diff, this.front()) ? 'wet' : 'dry';
    if (kind === 'loupe') this.loupeTargetId = null;
    const order = this.found.size + 1;
    this.found.set(diff.id, { kind, order });
    this.editionFound++;
    this.lastFoundLine = diff.line ?? diff.story ?? diff.explanation ?? '';
    this.ledger.addFind(kind === 'wet' ? 'wet' : 'dry');
    const pulled = this.bands.markSealed(diff);
    if (pulled) {
      this.ledger.addPull();
      this.pullAddedInk = this.ink.pull();
    }
    if (this.isComplete()) this.finish();
    return { diff, kind, order, pulled, pullAddedInk: this.pullAddedInk };
  }

  useLoupe() {
    if (this.finished || this.loupeTargetId !== null) return false;
    const target = pickLoupeTarget(this.scene.diffs, this.found, this.front());
    if (!target || !this.ink.spend(1)) return false;
    this.loupeTargetId = target.id;
    return true;
  }

  useRewet() {
    if (this.finished || !this.ink.spend(1)) return false;
    this.rewets++;
    return true;
  }

  tick(dt) {
    if (this.finished) return;
    this.elapsed += dt;
    if (this.front() >= 100 || this.isComplete()) this.finish();
  }

  foundCount() {
    return this.found.size;
  }

  leftCount() {
    return this.scene.diffs.length - this.foundCount();
  }

  isComplete() {
    return this.leftCount() === 0;
  }

  finish() {
    if (this.finished) return this.result;
    this.finished = true;
    this.loupeTargetId = null;
    const score = this.ledger.finish(this.front());
    this.banked = this.isFinal ? 0 : Math.min(RATES.BANK_CAP, this.ink.drops);
    this.cashed = this.ink.drops - this.banked;
    this.cashPts = this.cashed * RATES.INK_CASH;
    this.sceneTotal = score + this.cashPts;
    this.result = {
      banked: this.banked,
      cashed: this.cashed,
      cashPts: this.cashPts,
      wetLeftBonus: this.ledger.wetLeftBonus,
      sceneTotal: this.sceneTotal,
      runTotal: this.runTotal,
      editionFound: this.editionFound,
    };
    return this.result;
  }
}
