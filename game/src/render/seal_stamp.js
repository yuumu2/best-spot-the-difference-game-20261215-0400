import {circle,label,red,matte,paper,soot} from './layout.js'
import {stampScale,clamp} from '../util/easing.js'
export function stamp(c,f,age){
  const {d,wet,n,loupe}=f,color=wet?red:matte
  const scale=stampScale(age/.16)
  c.save()
  c.translate(d.cx,d.cy)
  c.scale(scale,scale)
  if(!wet)c.setLineDash([12,4])
  circle(c,0,0,34,color,7)
  c.setLineDash([])
  if(wet){
    c.beginPath()
    c.arc(0,0,34,3.54,4.97)
    c.arc(0,0,29,4.97,3.54,true)
    c.fillStyle='#fff'
    c.globalAlpha=1-.12*clamp(age/2)
    c.fill()
    c.globalAlpha=1
    circle(c,16,-29,2.5,paper)
  }
  circle(c,0,0,15,paper)
  label(c,n,0,1,23,color,'center',29,true)
  if(loupe){
    circle(c,17,17,10,paper)
    circle(c,15,15,5,soot,2)
    c.beginPath()
    c.moveTo(19,19)
    c.lineTo(24,24)
    c.stroke()
  }
  if(age<.25)for(let i=0;i<8;i++){
    const t=i*2.4,r=39+age*46+i%3*3
    circle(c,r*Math.cos(t),r*Math.sin(t),(1-age*4)*(1.5+i%3),color)
  }
  c.restore()
}
