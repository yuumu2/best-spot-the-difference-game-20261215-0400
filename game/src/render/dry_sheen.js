import {box,circle,brass,soot,paper} from './layout.js'
import {clamp} from '../util/easing.js'
export function sheen(c,s){
  const x=616*s.front/100,age=s.elapsed-s.lastRewet
  c.save()
  c.beginPath()
  c.rect(x,0,616-x,560)
  c.clip()
  c.globalAlpha=s.rewetMarks?.09:.14
  c.fillStyle='#fff'
  for(let i=-150;i<800;i+=84){
    const w=s.front>=85?4:23
    c.beginPath()
    c.moveTo(i,0)
    c.lineTo(i+w,0)
    c.lineTo(i+w-117,560)
    c.lineTo(i-117,560)
    c.fill()
  }
  if(s.rewetMarks){
    c.globalAlpha=.055
    for(let i=0;i<616;i+=32)box(c,'#fff',i,0,5,560)
    if(age<.4&&s.phase==='scene')box(c,soot,616*(1-age/.4),0,24,560)
  }
  c.restore()
  c.save()
  c.globalAlpha=.14
  box(c,soot,x-4,0,8,560)
  c.globalAlpha=.85
  box(c,brass,x-1,0,2,560)
  c.restore()
  const u=clamp(x,13,603)
  circle(c,u,10,6,soot,2)
  box(c,soot,u-10,10,20,21)
  box(c,brass,u-8,12,16,17)
  const flicker=s.phase==='scene'&&s.front>=85?Math.sin(s.elapsed*23):0
  circle(c,u,20,5+flicker,paper)
  box(c,soot,u-12,30,24,3)
}
