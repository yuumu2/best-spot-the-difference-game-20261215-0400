import { ui,label,button,buttons,footer } from './layout.js'
import { EDITION_TOTAL } from '../config/sets.js'
import { resultsStrip } from './results_strip.js'
import { storyStrip } from './story_strip.js'

function census(ctx,s,now,compact) {
  const x=compact?184:246
  const width=compact?151:186
  label(ctx,s.left,16,658,49,ui.indigo,'left',59,'Georgia')
  label(ctx,'LEFT /',compact?72:88,659,compact?16:21,ui.soot)
  label(ctx,s.scene.diffs.length,x-12,658,46,ui.indigo,'right',54,'Georgia')
  label(ctx,'EDITION '+s.edition+' / '+EDITION_TOTAL,18,699,16,ui.indigo)
  label(ctx,'STILL MISSING',x,638,12,ui.soot)
  for(const [j,row] of s.rows.entries()) {
    const y=654+j*16
    label(ctx,row.band,x,y,14,ui.indigo)
    const pull=s.pulls.find(p=>p.band===row.band)
    if(pull&&now-pull.time<1.65&&s.phase==='scene') {
      ctx.fillStyle=ui.red
      ctx.fillRect(x+16,y-8,width-18,16)
      const reward=pull.addedInk?' +25 · +1 INK':' +25'
      label(ctx,'PULL '+row.band+reward,x+21,y,13,ui.light,'left',width-26)
      continue
    }
    ctx.save()
    if(s.front>=85&&!row.pulled&&s.phase==='scene') ctx.globalAlpha=.74+.26*Math.cos(now*Math.PI*2)
    for(let n=0;n<row.total;n++) {
      ctx.beginPath()
      ctx.arc(x+31+n*(compact?27:34),y,5.3,0,Math.PI*2)
      ctx.lineWidth=1.7
      ctx.strokeStyle=n<row.sealed?ui.red:ui.soot
      if(n<row.sealed) {
        ctx.fillStyle=ui.red
        ctx.fill()
      }
      ctx.stroke()
    }
    ctx.restore()
  }
}
const rates='FIND 10 · WET ×3 · PULL +25 · BLOT −5 · WET-LEFT ×2 · INK CASH +15'
export function censusFooter(ctx,s,now=s.elapsed) {
  const results=s.phase==='results'
  ctx.fillStyle=ui.cream
  ctx.fillRect(0,footer.y,footer.w,footer.h)
  ctx.fillStyle=ui.soot
  ctx.fillRect(16,footer.y,1248,2)
  census(ctx,s,now,results)
  if(results) {
    storyStrip(ctx,s)
    label(ctx,rates,1020,637,12,ui.soot,'right',489)
    resultsStrip(ctx,s)
    return
  }
  label(ctx,rates,442,646,14,ui.soot,'left',577)
  label(ctx,s.ledger.toString(),442,673,21,ui.indigo,'left',574)
  label(ctx,s.last?.diff.line??'Seal a difference on either print before the ink dries.',442,700,18,ui.red,'left',574,'Georgia')
  button(ctx,buttons.loupe,'LOUPE',s.ink>0&&!s.loupe.active,s.loupe.active?'IN USE':'1 INK')
  button(ctx,buttons.rewet,'RE-WET',s.ink>0,'1 INK · −15%')
}
