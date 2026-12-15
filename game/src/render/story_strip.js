import { label,ui } from './layout.js'
export function storyStrip(ctx,s) {
  const ordered=[
    ...s.seals.map(({diff,n})=>({diff,n})),
    ...s.scene.diffs.filter(d=>!s.found.has(d.id)).map(diff=>({diff,n:null}))
  ]
  label(ctx,"THE APPRENTICE’S ERRATA",343,637,12,ui.red)
  ordered.forEach(({diff,n},j)=>{
    const x=343+Math.floor(j/5)*227,y=650+(j%5)*11.8
    label(ctx,n??'–',x,y,11,n?ui.red:ui.soot,'left',15)
    label(ctx,diff.line,x+18,y,11.5,n?ui.indigo:ui.soot,'left',204,'Arial',n?600:400)
  })
}
