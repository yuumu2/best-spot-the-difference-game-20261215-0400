import {FIND,WET,PULL,BLOT,WET_LEFT,CASH} from '../config/rates.js'
export class ScoreLedger {
  W=0; D=0; P=0; X=0; bonus=0; cash=0
  find(wet,loupe=false){
    if(wet&&!loupe){this.W++; return FIND*WET}
    this.D++
    return FIND
  }
  pull(){this.P++; return PULL}
  blot(){this.X++; return BLOT}
  get subtotal(){return (this.W*WET+this.D)*FIND+this.P*PULL+this.X*BLOT}
  get score(){return this.subtotal+this.bonus+this.cash}
  finish(front,clear,cashed){
    this.bonus=clear?Math.round((100-front)*WET_LEFT):0
    this.cash=cashed*CASH
    return this.score
  }
}
