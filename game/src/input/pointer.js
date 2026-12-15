import { panels,buttons,inRect } from '../render/layout.js'
export function canvasPoint(canvas,event) {
  const r=canvas.getBoundingClientRect()
  return {x:(event.clientX-r.left)*canvas.width/r.width,y:(event.clientY-r.top)*canvas.height/r.height}
}
export function routePointer(s,x,y) {
  const on=name=>inRect(buttons[name],x,y)
  if(s.phase==='title') {
    if(on('start')) s.start()
    return
  }
  if(s.phase==='results') {
    if(on('bank')&&s.hasNext&&s.remaining) s.allocate(s.bank?s.bank-1:2)
    if(on('next')) s.next()
    return
  }
  if(on('loupe')) return s.hint()
  if(on('rewet')) return s.rewet()
  for(const [index,b] of panels.entries()) {
    if(inRect(b,x,y)) return s.click(x-b.x,y-b.y,index)
  }
}
export function bindPointer(canvas,s,before,after) {
  canvas.addEventListener('pointerdown',event=>{
    if(event.button!==0||!event.isPrimary) return
    const {x,y}=canvasPoint(canvas,event)
    const phase=s.phase
    before()
    if(phase===s.phase) routePointer(s,x,y)
    after()
  })
  canvas.addEventListener('pointermove',event=>{
    const {x,y}=canvasPoint(canvas,event)
    const results=s.hasNext&&s.remaining?['bank','next']:['next']
    const choices=s.phase==='title'?['start']:s.phase==='results'?results:['loupe','rewet']
    const panel=s.phase==='scene'&&panels.some(b=>inRect(b,x,y))
    canvas.style.cursor=choices.some(k=>inRect(buttons[k],x,y))?'pointer':panel?'crosshair':'default'
  })
}
