import {Session} from './core/session.js'
import {stageTimeline} from './debug/stage_timeline.js'
import {bindPointer} from './input/pointer.js'
import {sound,unlock} from './audio/sfx.js'
import {box,label,red,paper,blue,soot,footer} from './render/layout.js'
import {drawPanels} from './render/panels.js'
import {header} from './render/hud_header.js'
import {census} from './render/census_footer.js'
import {results} from './render/results_strip.js'

const canvas=document.querySelector('canvas'),c=canvas.getContext('2d')
const shot=Number(new URLSearchParams(location.search).get('shot'))
const staged=[1,2,3,4].includes(shot)
const session=staged?stageTimeline(shot):new Session(sound)
function draw(){
  box(c,paper,0,0,1280,720)
  header(c,session)
  drawPanels(c,session)
  box(c,soot,16,footer-3,1248,2)
  if(session.phase==='results')results(c,session)
  else if(session.phase==='title'){
    label(c,'Find the changes on either print.',20,655,27,blue,'left',640,true)
    label(c,'Seal ahead of the drying line for triple points. Complete a band to earn ink.',20,691,19)
    box(c,red,941,641,323,65)
    label(c,'BEGIN FIRST PULL →',1102,675,23,paper,'center')
  }else census(c,session)
}
let previous
function frame(now){
  if(!document.hidden){
    if(previous!==undefined)session.advance(Math.min(.1,(now-previous)/1000))
    previous=now
    draw()
  }
  requestAnimationFrame(frame)
}
draw()
if(!staged){
  bindPointer(canvas,session,unlock)
  document.addEventListener('visibilitychange',()=>{previous=undefined})
  requestAnimationFrame(frame)
}
