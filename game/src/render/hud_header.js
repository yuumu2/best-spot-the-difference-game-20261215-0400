import { ui,label,format,header } from './layout.js'
import { INK } from '../config/rates.js'

function clock(seconds) {
  return Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0')
}

function wells(ctx,s) {
  label(ctx,'INK',774,20,13,ui.gold)
  const path=new Path2D('M0 -10C-2 -4 -7 0 -7 4A7 7 0 0 0 7 4C7 0 2 -4 0 -10Z')
  for(let j=0;j<INK.max;j++) {
    ctx.save()
    ctx.translate(817+j*22,19)
    ctx.fillStyle=j<s.ink?ui.gold:ui.indigo
    ctx.strokeStyle=ui.cream
    ctx.lineWidth=1.5
    ctx.fill(path)
    ctx.stroke(path)
    ctx.restore()
  }
}
export function hudHeader(ctx,s) {
  ctx.fillStyle=ui.soot
  ctx.fillRect(0,0,header.w,header.h)
  label(ctx,'SECOND PROOF',16,21,26,ui.cream,'left',215,'Georgia')
  ctx.fillStyle=ui.gold
  ctx.fillRect(241,7,169,26)
  const tag=s.shot?'PROOF '+s.shot+' OF 4 · '+clock(s.elapsed):'SCENE '+s.scene.id+' OF 9'
  label(ctx,tag,325,21,14,ui.soot,'center',158)
  label(ctx,'SCENE '+format(s.ledger.score)+'  ·  RUN '+format(s.run),433,13,19,ui.light,'left',322)
  label(ctx,s.scene.name.toUpperCase(),433,31,12,ui.gold,'left',322)
  wells(ctx,s)
  ctx.fillStyle=ui.cream
  ctx.fillRect(930,15,163,10)
  ctx.fillStyle=ui.ochre
  ctx.fillRect(930,15,163*s.front/100,10)
  label(ctx,'DRY '+Math.floor(s.front)+'% · '+clock(s.seconds),1264,21,19,ui.gold,'right',162)
}
