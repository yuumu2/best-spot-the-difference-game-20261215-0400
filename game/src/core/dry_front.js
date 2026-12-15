import {BLOT_ADVANCE,REWET} from '../config/rates.js'
import {clamp} from '../util/easing.js'
export const dryFront=(elapsed,speed,blots=0,rewets=0)=>
  clamp(elapsed*speed+BLOT_ADVANCE*blots-REWET*rewets,0,100)
export const isWet=(diff,front)=>diff.xPct>front
export const remaining=(front,speed)=>Math.ceil((100-front)/speed-1e-9)
