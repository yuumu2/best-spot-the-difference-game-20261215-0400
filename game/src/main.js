import { Session } from './core/session.js'
import { stageTimeline } from './debug/stage_timeline.js'
import { bindPointer } from './input/pointer.js'
import { createAudio } from './audio/sfx.js'
import { drawPanels,drawPreview } from './render/panels.js'
import { censusFooter } from './render/census_footer.js'
import { hudHeader } from './render/hud_header.js'
import { ui,label,button,buttons,panels,W,H } from './render/layout.js'
import { clamp,lerp } from './util/easing.js'

const canvas=document.getElementById('proof')
const ctx=canvas.getContext('2d')
const shot=Number(new URLSearchParams(location.search).get('shot'))
const staged=[1,2,3,4].includes(shot)
const audio=createAudio()
const s=staged?stageTimeline(shot):new Session(audio.play)

function title() {
  drawPreview(ctx,s.scene)
  ctx.fillStyle='rgba(38,34,30,.56)'
  ctx.fillRect(0,0,W,H)
  ctx.fillStyle=ui.cream
  ctx.fillRect(269,154,742,412)
  ctx.strokeStyle=ui.soot
  ctx.lineWidth=3
  ctx.strokeRect(279,164,722,392)
  label(ctx,'THE PRINTMAKER’S EDITION    ·    9 SCENES',640,205,15,ui.red,'center')
  label(ctx,'SECOND PROOF',640,272,69,ui.indigo,'center',680,'Georgia')
  label(ctx,'Find the apprentice’s changes on either print.',640,338,24,ui.soot,'center',658,'Georgia')
  label(ctx,'Seal ahead of the drying line for triple points.',640,374,20,ui.soot,'center')
  label(ctx,'Complete a row for ink. Spend it on a hint or more time.',640,404,17,ui.indigo,'center')
  button(ctx,buttons.start,'PULL THE FIRST PROOF')
  label(ctx,'A loupe find earns 10 points. A missed click speeds up drying.',640,525,15,ui.soot,'center')
}
function popup(now) {
  const seal=s.last
  if(!seal||s.shot||s.phase!=='scene') return
  const age=now-seal.time
  if(age>=1.65) return
  const t=clamp((age-.75)/.9)
  const text='+'+seal.points+(seal.wet?' WET ×3':seal.hinted?' LOUPE':' DRY')+' · '+seal.diff.line
  const b=panels[seal.panel]
  const x=lerp(clamp(b.x+seal.diff.cx,211,W-211),703,t)
  const y=lerp(Math.max(100,b.y+seal.diff.cy-57),673,t)-78*Math.sin(t*Math.PI)
  ctx.save()
  ctx.globalAlpha=1-t
  ctx.fillStyle=ui.soot
  ctx.fillRect(x-205,y-16,410,32)
  label(ctx,text,x,y,16,ui.cream,'center',394)
  ctx.restore()
}

function render(now) {
  ctx.fillStyle=ui.cream
  ctx.fillRect(0,0,W,H)
  if(s.phase==='title') return title()
  hudHeader(ctx,s)
  drawPanels(ctx,s,now)
  censusFooter(ctx,s,now)
  popup(now)
}

let previous=performance.now(),animationTime=0
function update() {
  const current=performance.now()
  const dt=clamp((current-previous)/1000,0,.1)
  previous=current
  if(document.hidden) return
  if(s.phase==='scene') {
    s.advance(s.elapsed+dt)
    animationTime=s.elapsed
  } else if(s.phase==='results') animationTime+=dt
}
function loop() {
  update()
  render(animationTime)
  requestAnimationFrame(loop)
}
if(staged) {
  render(s.elapsed)
  canvas.dataset.ready='true'
} else {
  document.addEventListener('visibilitychange',()=>{
    previous=performance.now()
  })
  bindPointer(canvas,s,()=>{
    audio.unlock()
    update()
  },()=>{
    animationTime=s.elapsed??0
    previous=performance.now()
  })
  loop()
}
