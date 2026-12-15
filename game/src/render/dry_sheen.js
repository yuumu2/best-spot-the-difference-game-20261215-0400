import { ui } from './layout.js'
import { FRONT } from '../config/rates.js'
import { clamp,easeOut } from '../util/easing.js'

export function drySheen(ctx,front,opts={}) {
  const x=616*front/100
  const time=opts.time??0
  ctx.save()
  ctx.beginPath()
  ctx.rect(x,0,616-x,560)
  ctx.clip()
  const shine=ctx.createLinearGradient(0,0,616,145)
  for(let i=0;i<=8;i++) {
    const pos=i/9
    shine.addColorStop(pos,'rgba(255,255,255,0)')
    shine.addColorStop(pos+.019,'rgba(255,255,255,.15)')
    shine.addColorStop(pos+.029,'rgba(255,255,255,.035)')
    shine.addColorStop(pos+.036,'rgba(255,255,255,.12)')
    shine.addColorStop(pos+.092,'rgba(255,255,255,0)')
  }
  ctx.globalAlpha=clamp((100-front)/FRONT.warning)
  ctx.fillStyle=shine
  ctx.fillRect(x,0,616-x,560)
  ctx.restore()
  for(const mark of opts.rewetMarks??[]) {
    const t=clamp((time-mark.time)/.4)
    const end=mark.from*6.16
    const left=Math.max(0,end-6.16*FRONT.rewet*easeOut(t))
    ctx.fillStyle='rgba(38,34,30,.055)'
    for(let u=left;u<end;u+=11) ctx.fillRect(u,0,4,560)
    if(t<1) {
      ctx.fillStyle=ui.soot
      ctx.fillRect(left,0,8,560)
    }
  }
  const glow=ctx.createLinearGradient(x-7,0,x+7,0)
  glow.addColorStop(0,'#fff9e900')
  glow.addColorStop(.5,'#fff9e9bb')
  glow.addColorStop(1,'#fff9e900')
  ctx.fillStyle=glow
  ctx.fillRect(x-7,0,14,560)
  ctx.fillStyle=ui.ochre
  ctx.fillRect(x-1,0,2,560)
}

export function dryingLamp(ctx,front,time,mirror=false,active=true) {
  ctx.save()
  const margin=mirror?8:16
  ctx.translate(clamp(6.16*front,margin,616-margin),mirror?6:12)
  ctx.lineJoin='round'
  ctx.strokeStyle=ui.soot
  ctx.lineWidth=2
  ctx.fillStyle=ui.gold
  const shape=new Path2D(mirror?'M-6 -4H6L0 7Z':'M-5 -9H5L7 1L13 7H-13L-7 1Z')
  if(!mirror) {
    ctx.beginPath()
    ctx.arc(0,7,6,0,Math.PI*2)
    ctx.fillStyle=active&&front>=100-FRONT.warning&&Math.sin(time*20)<0?ui.ochre:ui.light
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle=ui.gold
  }
  ctx.fill(shape)
  ctx.stroke(shape)
  ctx.restore()
}
