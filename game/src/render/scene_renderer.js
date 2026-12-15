import { PALETTE,PANEL } from '../config/rates.js'
import { rng } from '../util/rng.js'
import { tools } from './carve.js'
import { drawField,drawCounts } from './fields.js'
import { vessels } from './kinds/vessels.js'
import { creatures } from './kinds/creatures.js'
import { structures } from './kinds/structures.js'
import { objects } from './kinds/objects.js'
import { motifs } from './kinds/motifs.js'
const kinds={...vessels,...creatures,...structures,...objects,...motifs}

export function resolveScene(scene,variant) {
  const list=scene.objects.map((o,index)=>({...o,index}))
  const counts=new Map()
  if(variant==='proof') for(const {id,apply:a} of scene.diffs) {
    if(a.addObject) list.push({...a.addObject,index:'add'+id})
    if(a.removeObject!=null) list[a.removeObject]=null
    if(a.recolorObject!=null) list[a.recolorObject].ink=a.ink
    if(a.recutObject!=null) list[a.recutObject].variant=a.variant
    if(a.shiftObject!=null) {
      const o=list[a.shiftObject]
      o.x+=a.dx
      o.y+=a.dy
    }
    if(a.flipObject!=null) list[a.flipObject].flip=!list[a.flipObject].flip
    if(a.countField) counts.set(id,a.countField.delta)
  }
  return {list:list.filter(Boolean),counts}
}
export function drawObject(ctx,scene,o) {
  ctx.save()
  const random=rng(scene.id,o.index)
  ctx.translate(o.x,o.y)
  ctx.scale(o.flip?-o.scale:o.scale,o.scale)
  ctx.rotate((random()-.5)*.035)
  kinds[o.kind](tools(ctx,random,o.ink),o.variant)
  ctx.restore()
}
export function drawScene(ctx,scene,variant='master',opts={}) {
  ctx.save()
  ctx.translate(opts.x??0,opts.y??0)
  ctx.beginPath()
  ctx.rect(0,0,PANEL.width,PANEL.height)
  ctx.clip()
  ctx.lineJoin='round'
  ctx.lineCap='round'
  ctx.fillStyle=PALETTE.cream
  ctx.fillRect(0,0,PANEL.width,PANEL.height)
  const {list,counts}=resolveScene(scene,variant)
  drawField(ctx,scene)
  for(const o of list) drawObject(ctx,scene,o)
  drawCounts(ctx,scene,counts)
  ctx.restore()
}
