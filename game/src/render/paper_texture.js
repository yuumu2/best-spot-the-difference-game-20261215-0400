import { rng } from '../util/rng.js'
import { ui } from './layout.js'

export function paperTexture(ctx,sceneId,w=616,h=560) {
  ctx.save()
  ctx.lineWidth=.8
  for(let n=0;n<4200;n++) {
    const r=rng(sceneId,'fiber'+n)
    const x=r()*w,y=r()*h
    ctx.strokeStyle=r()<.5?ui.soot:ui.cream
    ctx.globalAlpha=.045+r()*.115
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(x+r()*4,y+r()*2-1)
    ctx.stroke()
  }
  ctx.globalAlpha=1
  ctx.fillStyle=ui.cream
  for(let edge=0;edge<4;edge++) {
    for(let j=0;j<(edge%2?h:w);j+=3) {
      const depth=1+rng(sceneId,'deckle'+edge+'-'+j)()*3
      if(edge%2) ctx.fillRect(edge===1?0:w-depth,j,depth,3)
      else ctx.fillRect(j,edge===0?0:h-depth,3,depth)
    }
  }
  ctx.restore()
}
