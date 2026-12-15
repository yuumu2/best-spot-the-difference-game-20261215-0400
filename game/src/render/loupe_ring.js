import { LOUPE } from '../config/rates.js'
import { ui } from './layout.js'
export function loupeRing(ctx,target) {
  ctx.save()
  ctx.translate(target.x,target.y)
  const ring=(offset,width,color)=>{
    ctx.beginPath()
    ctx.arc(0,0,LOUPE.radius+offset,0,Math.PI*2)
    ctx.lineWidth=width
    ctx.strokeStyle=color
    ctx.stroke()
  }
  ring(0,8,ui.soot)
  ring(0,5.5,ui.ochre)
  ring(-1,2,ui.gold)
  ring(-8,4,ui.soot)
  ring(-8,2,ui.gold)
  ctx.lineWidth=2.3
  ctx.strokeStyle=ui.light
  ctx.beginPath()
  ctx.arc(0,0,65,3.6,4.8)
  ctx.stroke()
  ctx.restore()
}
