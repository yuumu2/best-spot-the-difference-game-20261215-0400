import {circle,soot} from './layout.js'
export function blot(c,b,age){
  if(age>=8)return
  c.save()
  c.translate(b.x,b.y)
  c.globalAlpha=.86*(1-age/8)
  for(let i=0;i<19;i++){
    const r=i*1.5
    circle(c,r*Math.cos(i*7),r*Math.sin(i*7),12-i*.57,soot)
  }
  c.restore()
}
