import { PALETTE } from '../config/rates.js'
export const W=1280,H=720
export const header={x:0,y:0,w:1280,h:60}
export const footer={x:0,y:628,w:1280,h:92}
export const panels=[16,648].map(x=>({x,y:60,w:616,h:560}))
export const ui={...PALETTE,red:'#bf3522',deep:'#841e16',gold:'#efbc61',light:'#fff9e9'}
export const buttons={
  start:{x:493,y:440,w:294,h:54},
  loupe:{x:1034,y:642,w:110,h:62},rewet:{x:1152,y:642,w:112,h:62},
  bank:{x:1034,y:634,w:109,h:38},next:{x:1150,y:634,w:114,h:38}
}
export function label(ctx,text,x,y,size,color=ui.soot,align='left',max=1280,face='Arial',weight=700) {
  ctx.font=weight+' '+size+'px '+face
  ctx.textBaseline='middle'
  ctx.textAlign=align
  ctx.fillStyle=color
  ctx.fillText(text,x,y,max)
}
export function button(ctx,b,text,enabled=true,sub='') {
  ctx.fillStyle=enabled?ui.indigo:'#79756b'
  ctx.fillRect(b.x,b.y,b.w,b.h)
  const x=b.x+b.w/2,y=b.y+b.h/2
  label(ctx,text,x,y-(sub?9:0),16,ui.light,'center',b.w-10)
  if(sub) label(ctx,sub,x,y+12,12,enabled?ui.gold:ui.cream,'center',b.w-8)
}
export const inRect=(b,x,y)=>x>=b.x&&y>=b.y&&x<b.x+b.w&&y<b.y+b.h
export const format=n=>n.toLocaleString('en-US')
