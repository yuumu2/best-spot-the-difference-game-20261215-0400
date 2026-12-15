import { INK } from '../config/rates.js'
import { cashValue } from './score_ledger.js'
import { clamp } from '../util/easing.js'
export class InkWell {
  constructor(bank=0) { this.drops=INK.base+clamp(bank,0,INK.bank) }
  pull() {
    const before=this.drops
    this.drops=Math.min(INK.max,before+INK.pull)
    return this.drops>before
  }
  spend(cost=1) {
    if(cost<=0||this.drops<cost) return false
    this.drops-=cost
    return true
  }
  settle(requestedBank=INK.bank) {
    const bank=clamp(Math.floor(requestedBank),0,Math.min(INK.bank,this.drops))
    const cash=cashValue(this.drops-bank)
    this.drops=0
    return {bank,cash}
  }
}
