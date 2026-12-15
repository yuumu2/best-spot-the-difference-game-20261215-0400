import { ui } from './layout.js'
import { rng } from '../util/rng.js'
import { clamp } from '../util/easing.js'
export function blotMark(ctx,mark,fade) {
  if(fade<=0) return
  ctx.save()
  ctx.translate(mark.x,mark.y)
  ctx.fillStyle=ui.soot
  ctx.globalAlpha=clamp(fade)
  const r=rng(mark.time,'blot')
  ctx.beginPath()
  for(let i=0;i<28;i++) {
    const a=r()*Math.PI*2,d=i<18?r()*9:12+r()*15
    const x=d*Math.cos(a),y=d*Math.sin(a)
    ctx.moveTo(x,y)
    ctx.ellipse(x,y,i<18?8:r()*3,1+r()*4,-.4,0,Math.PI*2)
  }
  ctx.fill()
  ctx.restore()
}
