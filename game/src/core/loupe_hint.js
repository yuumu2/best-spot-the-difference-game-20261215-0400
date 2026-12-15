import { rng } from '../util/rng.js'
import { LOUPE } from '../config/rates.js'
export function targetDiff(diffs,found,front) {
  let ahead=null, behind=null
  for(const d of diffs) {
    if(found.has(d.id)) continue
    if(d.xPct>front) {
      if(!ahead||d.xPct<ahead.xPct) ahead=d
    } else if(!behind||d.xPct>behind.xPct) behind=d
  }
  return ahead??behind
}
export class LoupeHint {
  active=null
  use(scene,found,front,well) {
    if(this.active) return null
    const diff=targetDiff(scene.diffs,found,front)
    if(!diff||!well.spend()) return null
    const random=rng(scene.id,'hint'+diff.id)
    const angle=random()*Math.PI*2, r=LOUPE.offset*random()
    return this.active={id:diff.id,x:diff.cx+r*Math.cos(angle),y:diff.cy+r*Math.sin(angle)}
  }
  seal(id) {
    if(this.active?.id!==id) return false
    this.active=null
    return true
  }
}
