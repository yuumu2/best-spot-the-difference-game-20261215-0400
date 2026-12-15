import {INKS} from '../config/rates.js'
export const {cream:paper,soot:soot,indigo:blue,ochre:brass,sage}=INKS
export const red='#cb381e', matte='#a45745'
export const panels=[16,648], top=60, footer=628
export const buttons={
  loupe:[1042,639,104,69],rewet:[1156,639,108,69],
  less:[997,681,33,30],more:[1102,681,33,30],next:[1146,642,118,65]
}
export function label(c,str,x,y,size,color=soot,align='left',max=1280,serif=false){
  c.fillStyle=color
  c.font='bold '+size+'px '+(serif?'Georgia,serif':'Arial,sans-serif')
  c.textAlign=align
  c.textBaseline='middle'
  c.fillText(str,x,y,max)
}
export function box(c,color,...rect){
  c.fillStyle=color
  c.fillRect(...rect)
}
export function circle(c,x,y,r,color,width=0){
  c.beginPath()
  c.arc(x,y,r,0,Math.PI*2)
  if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  else {c.fillStyle=color;c.fill()}
}
export const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0')
export const number=n=>n.toLocaleString('en-US')
