import {label,box,buttons,red,blue,soot,paper} from './layout.js'
export function results(c,s){
  const {subtotal,bonus,cash,score}=s.ledger
  const {banked,cashed}=s.allocation
  const ordered=[...s.found.values()].map(f=>f.d).concat(s.scene.diffs.filter(d=>!s.found.has(d.id)))
  label(c,"THE APPRENTICE'S ERRATA",16,637,14,red)
  label(c,s.left+' LEFT / '+ordered.length+'     ·     EDITION '+s.edition+' / 111',258,637,13,blue)
  ordered.forEach((d,i)=>{
    const n=s.found.get(d.id)?.n
    const x=16+240*Math.floor(i/5),y=652+14*(i%5)
    label(c,(n?n+'. ':'○ ')+d.line,x,y,13,n?blue:soot,'left',232)
  })
  label(c,'SCENE '+subtotal,740,646,18,blue)
  label(c,'+'+bonus+' WET-LEFT = '+(subtotal+bonus),740,672,17)
  label(c,'+'+cash+' CASH = '+score,740,699,21,red)
  label(c,s.final?'CASH ALL':('BANK '+banked+' · CASH '+cashed),1066,649,16,blue,'center',144)
  label(c,cashed+' × 15 = +'+cash,1066,669,14,soot,'center')
  if(!s.final){
    for(const key of ['less','more']){
      const rect=buttons[key]
      box(c,blue,...rect)
      label(c,key==='less'?'−':'+',rect[0]+16,696,20,paper,'center')
    }
    label(c,'BANK '+banked,1066,697,14,blue,'center')
  }
  box(c,red,...buttons.next)
  label(c,s.final?'PLAY AGAIN':'NEXT →',1205,675,19,paper,'center',108)
}
