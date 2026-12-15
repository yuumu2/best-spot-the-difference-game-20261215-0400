import { FRONT } from '../config/rates.js'
import { clamp } from '../util/easing.js'
export const frontPct=(elapsed,speed,blots=0,rewets=0)=>
  clamp(elapsed*speed+FRONT.blot*blots-FRONT.rewet*rewets,0,100)
export const isWet=(diff,front)=>diff.xPct>front
export const secondsLeft=(front,speed)=>Math.ceil((100-front)/speed)
export const fixed=front=>front>=100
