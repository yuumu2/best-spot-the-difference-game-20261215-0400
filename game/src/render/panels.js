import { panels,ui,label } from './layout.js'
import { drawScene } from './scene_renderer.js'
import { paperTexture } from './paper_texture.js'
import { drySheen,dryingLamp } from './dry_sheen.js'
import { sealStamp } from './seal_stamp.js'
import { blotMark } from './blot_mark.js'
import { loupeRing } from './loupe_ring.js'
import { BLOT } from '../config/rates.js'

let cachedScene,prints
function prepare(scene) {
  if(scene===cachedScene) return
  prints=['master','proof'].map(variant=>{
    const canvas=document.createElement('canvas')
    canvas.width=616
    canvas.height=560
    const ctx=canvas.getContext('2d')
    drawScene(ctx,scene,variant)
    paperTexture(ctx,scene.id)
    return canvas
  })
  cachedScene=scene
}

function impressions(ctx,s,index,now) {
  for(const mark of s.blots) if(mark.panel===index) {
    blotMark(ctx,mark,1-(now-mark.time)/BLOT.fadeSeconds)
  }
  for(const seal of s.seals) {
    const age=s.shot?(s.shot===2&&seal.diff.id==='A2'?0:3):now-seal.time
    sealStamp(ctx,seal,age)
  }
  if(s.loupe.active) loupeRing(ctx,s.loupe.active)
  if(s.phase==='results'&&s.left) {
    ctx.setLineDash([3,5])
    ctx.strokeStyle=ui.soot
    ctx.lineWidth=4
    for(const d of s.scene.diffs) if(!s.found.has(d.id)) {
      ctx.beginPath()
      ctx.arc(d.cx,d.cy,34,0,Math.PI*2)
      ctx.stroke()
    }
  }
}
export function drawPanels(ctx,s,now=s.elapsed) {
  prepare(s.scene)
  const blotAge=now-(s.blots.at(-1)?.time??-10)
  const sealAge=now-(s.last?.time??-10)
  for(const [index,b] of panels.entries()) {
    ctx.save()
    ctx.translate(b.x,b.y)
    ctx.fillStyle=index?ui.indigo:ui.soot
    ctx.fillRect(0,-20,b.w,20)
    label(ctx,index?'SECOND PROOF · WET':'MASTER PROOF',b.w/2,-10,13,ui.cream,'center')
    ctx.save()
    ctx.beginPath()
    ctx.rect(0,0,b.w,b.h)
    ctx.clip()
    if(!s.shot) {
      if(blotAge<.22) ctx.translate(4*Math.sin(blotAge*105)*(1-blotAge/.22),0)
      if(sealAge<.16) ctx.translate(0,2*Math.sin(Math.PI*sealAge/.16))
    }
    ctx.drawImage(prints[index],0,0)
    if(index) drySheen(ctx,s.front,{time:now,rewetMarks:s.rewetMarks})
    impressions(ctx,s,index,now)
    ctx.restore()
    ctx.lineWidth=2
    ctx.strokeStyle=ui.soot
    ctx.strokeRect(0,0,b.w,b.h)
    dryingLamp(ctx,s.front,now,!index,s.phase==='scene')
    ctx.restore()
  }
}

export function drawPreview(ctx,scene) {
  prepare(scene)
  panels.forEach((p,i)=>ctx.drawImage(prints[i],p.x,p.y))
}
