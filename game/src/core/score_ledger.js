import { RATES as r } from '../config/rates.js'
export const cashValue=drops=>drops*r.cash
export class ScoreLedger {
  constructor(run=0,edition=0) {
    this.enteringRun=run
    this.enteringEdition=edition
  }
  get run() { return this.enteringRun+this.score }
  get edition() { return this.enteringEdition+this.W+this.D }
  get expansion() {
    return this.toString()+'  →  +'+this.bonus+' WET-LEFT = '+(this.subtotal+this.bonus)+
      '  →  +'+this.cash+' CASH = '+this.score
  }
  W=0; D=0; P=0; X=0
  bonus=0; cash=0
  find(wet,hinted=false) {
    const key=wet&&!hinted?'W':'D'
    this[key]++
    return key==='W'?r.wet:r.find
  }
  pull() { this.P++; return r.pull }
  blot() { this.X++; return r.blot }
  get subtotal() { return this.W*r.wet+this.D*r.find+this.P*r.pull+this.X*r.blot }
  get score() { return this.subtotal+this.bonus+this.cash }
  finish(front,clear,cash=0) {
    this.bonus=clear?Math.round((100-front)*r.wetLeft):0
    this.cash=cash
    return this.score
  }
  toString() {
    return this.W+'W×30 + '+this.D+'D×10 + '+this.P+'P×25 − '+this.X+'X×5 = '+this.subtotal
  }
}
