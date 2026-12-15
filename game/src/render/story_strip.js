import {label,box,red,blue,paper,panels,top} from './layout.js'
export function story(c,s){
  const f=[...s.found.values()].at(-1)
  label(c,f?.d.line??'Seal a difference on either print before the ink dries.',365,698,18,blue,'left',655,true)
  if(!f||s.shot)return
  const t=(s.elapsed-f.time)/1.15
  if(t>=1)return
  const x=Math.max(184,Math.min(1096,(panels[f.panel]+f.d.cx)*(1-t)+690*t))
  const y=Math.max(80,(top+f.d.cy)*(1-t)+670*t-220*t*(1-t))
  c.save()
  c.globalAlpha=Math.min(1,(1-t)*4)
  box(c,red,x-180,y-13,360,26)
  label(c,'+'+f.points+(f.wet?' WET ×3':f.loupe?' LOUPE':' DRY')+' · '+f.d.line,x,y,15,paper,'center',350)
  c.restore()
}
