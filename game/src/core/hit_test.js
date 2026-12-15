import { HIT_PAD } from '../config/rates.js'
export function contains(diff,x,y,pad=HIT_PAD) {
  return Math.abs(x-diff.cx)<=diff.w/2+pad && Math.abs(y-diff.cy)<=diff.h/2+pad
}
export const hitTest=(diffs,x,y,found=new Set())=>
  diffs.find(d=>!found.has(d.id)&&contains(d,x,y))??null
