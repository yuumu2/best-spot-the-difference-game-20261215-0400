import {rng} from '../util/rng.js'
export function chooseHint(diffs,found,front){
  const left=diffs.filter(d=>!found.has(d.id))
  const ahead=left.filter(d=>d.xPct>front)
  return (ahead.length?ahead:left).sort((a,b)=>Math.abs(a.xPct-front)-Math.abs(b.xPct-front))[0]
}
export class LoupeHint {
  target=null
  activate(scene,found,front){
    if(this.target)return false
    const d=chooseHint(scene.diffs,found,front)
    if(!d)return false
    const angle=rng(scene.id,d.id)()*2*Math.PI
    this.target={id:d.id,x:d.cx+19*Math.cos(angle),y:d.cy+19*Math.sin(angle)}
    return true
  }
  seal(id){
    if(this.target?.id!==id)return false
    this.target=null
    return true
  }
}
