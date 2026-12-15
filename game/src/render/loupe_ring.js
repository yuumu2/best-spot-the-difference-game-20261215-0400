import {brass,soot,paper,circle} from './layout.js'
export function loupeRing(c,{x,y}){
  circle(c,x,y,64,soot,6)
  circle(c,x,y,64,brass,4)
  circle(c,x,y,57,paper,4)
  circle(c,x,y,57,brass,2)
  for(let i=0;i<4;i++)circle(c,x+64*Math.cos(i*Math.PI/2),y+64*Math.sin(i*Math.PI/2),3,paper)
}
