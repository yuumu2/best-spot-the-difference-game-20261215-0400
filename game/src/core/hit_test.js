import {TOLERANCE} from '../config/rates.js'
export function hitTest(diffs,x,y,found=new Set()){
  let best=null, distance=Infinity
  for(const d of diffs){
    const dx=Math.abs(x-d.cx),dy=Math.abs(y-d.cy)
    if(found.has(d.id)||dx>d.w/2+TOLERANCE||dy>d.h/2+TOLERANCE)continue
    if(dx*dx+dy*dy<distance){best=d; distance=dx*dx+dy*dy}
  }
  return best
}
