import {panels,top,buttons} from '../render/layout.js'
export function bindPointer(canvas,s,unlock){
  function start(){
    unlock()
    if(s.phase==='title')s.start()
  }
  window.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.repeat){
      if(s.phase==='results')s.next()
      else start()
    }
  })
  canvas.addEventListener('click',e=>{
    const rect=canvas.getBoundingClientRect()
    const x=(e.clientX-rect.left)*1280/rect.width,y=(e.clientY-rect.top)*720/rect.height
    if(s.phase==='title')return start()
    unlock()
    const inside=([u,v,w,h])=>x>=u&&y>=v&&x<u+w&&y<v+h
    if(s.phase==='results'){
      if(inside(buttons.next))s.next()
      else if(!s.final){
        if(inside(buttons.less))s.allocate(s.allocation.banked-1)
        if(inside(buttons.more))s.allocate(s.allocation.banked+1)
      }
      return
    }
    for(const key of ['loupe','rewet'])if(inside(buttons[key]))return s.use(key)
    panels.forEach((u,i)=>{
      if(inside([u,top,616,560]))s.click(x-u,y-top,i)
    })
  })
}
