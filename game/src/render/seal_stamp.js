import { SEAL } from '../config/rates.js'
import { clamp,lerp,easeOut } from '../util/easing.js'
import { ui,label } from './layout.js'
import { rng } from '../util/rng.js'
export function stampScale(age) {
  const t=clamp(age/.16)
  return t<.6?lerp(1.25,.95,easeOut(t/.6)):lerp(.95,1,easeOut((t-.6)/.4))
}
export function sealStamp(ctx,seal,age) {
  const {cx,cy,id}=seal.diff
  const r=SEAL.radius,scale=stampScale(age)
  ctx.save()
  ctx.translate(cx,cy)
  ctx.scale(scale,scale)
  ctx.lineCap='round'
  const arc=(radius,width,color,start=0,end=Math.PI*2)=>{
    ctx.beginPath()
    ctx.arc(0,0,radius,start,end)
    ctx.strokeStyle=color
    ctx.lineWidth=width
    ctx.stroke()
  }
  arc(r,10,ui.cream)
  const ink=seal.wet?ui.red:'#98554b'
  if(!seal.wet) {
    ctx.lineCap='butt'
    const period=2*Math.PI*r/12
    ctx.setLineDash([period*.64,period*.36])
  }
  arc(r,SEAL.stroke,ink)
  ctx.setLineDash([])
  ctx.lineCap='round'
  if(seal.wet) {
    arc(r+1.7,1.8,ui.deep,.1,2.65)
    const end=4.42+clamp(age/2)*.26
    ctx.fillStyle=ui.light
    ctx.beginPath()
    ctx.arc(0,0,r+2.5,3.32,end)
    ctx.quadraticCurveTo(-25,-28,(r+2.5)*Math.cos(3.32),(r+2.5)*Math.sin(3.32))
    ctx.fill()
    arc(r,2.7,ui.light,4.85,5.02)
    arc(r+1,1.1,'#ffd499',.4,.93)
  } else {
    for(let i=0;i<7;i++) {
      ctx.save()
      ctx.rotate(i*.91+.15)
      ctx.strokeStyle=ui.cream
      ctx.lineWidth=1.4
      ctx.stroke(new Path2D('M30 0L33 2L35 -1L38 1M33 2L34 5'))
      ctx.restore()
    }
  }
  // Keep the numeral inside the impression and leave the centre open.
  ctx.translate(0,21)
  ctx.fillStyle=ink
  ctx.beginPath()
  ctx.arc(0,0,11,0,Math.PI*2)
  ctx.fill()
  label(ctx,seal.n,0,.5,15,ui.light,'center',19)
  ctx.translate(0,-21)
  if(seal.hinted) {
    ctx.translate(21,-19)
    ctx.fillStyle=ui.cream
    ctx.beginPath()
    ctx.arc(0,0,11,0,Math.PI*2)
    ctx.fill()
    arc(5,2.4,ui.soot)
    ctx.stroke(new Path2D('M4 4L9 9'))
    ctx.translate(-21,19)
  }
  if(age<.32) {
    ctx.fillStyle=ink
    for(let j=0;j<12;j++) {
      const random=rng(id,j)
      const a=random()*Math.PI*2,d=r+7+random()*12+age*30
      ctx.beginPath()
      ctx.arc(Math.cos(a)*d,Math.sin(a)*d,(1-age/.32)*(1+random()*2),0,Math.PI*2)
      ctx.fill()
    }
  }
  ctx.restore()
}
