import {START,CAP,BANK} from '../config/rates.js'
export class InkWell {
  constructor(banked=0){this.drops=START+Math.min(BANK,Math.max(0,banked))}
  spend(){
    if(!this.drops)return false
    this.drops--
    return true
  }
  pull(){
    if(this.drops>=CAP)return false
    this.drops++
    return true
  }
  settle(keep){
    const banked=Math.min(BANK,this.drops,Math.max(0,Math.floor(keep)))
    const cashed=this.drops-banked
    this.drops=banked
    return {banked,cashed}
  }
}
