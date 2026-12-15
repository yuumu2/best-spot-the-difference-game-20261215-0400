import {drawScene} from './scene_renderer.js'
import {panels,top,box,label,circle,blue,soot,paper,brass} from './layout.js'
import {texture} from './paper_texture.js'
import {sheen} from './dry_sheen.js'
import {stamp} from './seal_stamp.js'
import {blot} from './blot_mark.js'
import {loupeRing} from './loupe_ring.js'

const cache=new WeakMap()
function prints(scene){
  if(!cache.has(scene))cache.set(scene,['master','proof'].map(variant=>{
    const canvas=document.createElement('canvas')
    canvas.width=616
    canvas.height=560
    const c=canvas.getContext('2d')
    drawScene(c,scene,variant)
    texture(c)
    return canvas
  }))
  return cache.get(scene)
}
export function drawPanels(c,s){
  const art=prints(s.scene),end=s.phase==='results'
  const seals=[...s.found.values()],last=seals.at(-1)
  const age=end?10:s.elapsed-(last?.stampTime??last?.time)
  const shake=end?10:s.elapsed-s.blots.at(-1)?.time
  panels.forEach((x,i)=>{
    box(c,blue,x,40,616,20)
    label(c,i?'SECOND PROOF · WET':'MASTER PROOF',x+308,51,14,paper,'center')
    box(c,soot,x-1,top-1,618,562)
    c.save()
    c.translate(x,top)
    c.beginPath()
    c.rect(0,0,616,560)
    c.clip()
    c.translate(shake<.18?4*Math.cos(shake*90):0,age<.1?2:0)
    c.drawImage(art[i],0,0)
    if(i)sheen(c,s)
    else box(c,brass,6.16*s.front-2,0,4,12)
    for(const b of s.blots)if(b.panel===i)blot(c,b,s.elapsed-b.time)
    for(const f of seals)stamp(c,f,end?10:s.elapsed-(f.stampTime??f.time))
    if(s.hint.target)loupeRing(c,s.hint.target)
    if(end){
      c.setLineDash([3,5])
      for(const d of s.scene.diffs)if(!s.found.has(d.id))circle(c,d.cx,d.cy,34,soot,3)
    }
    c.restore()
  })
}
