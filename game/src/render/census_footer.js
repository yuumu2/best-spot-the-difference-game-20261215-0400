import {label,box,circle,buttons,red,blue,soot,paper,brass} from './layout.js'
import {story} from './story_strip.js'
export function census(c,s){
  const l=s.ledger
  label(c,s.left+' LEFT / '+s.scene.diffs.length,16,660,46,blue,'left',182,true)
  label(c,'EDITION '+s.edition+' / 111',18,699,16,soot)
  label(c,'STILL MISSING',213,637,12,blue)
  s.bands.rows.forEach(({band,ids},i)=>{
    const y=654+17*i
    if(s.pull?.band===band&&s.elapsed-s.pull.time<1.8){
      box(c,red,209,y-8,145,16)
      label(c,'PULL '+band+' +25'+(s.pull.added?' · +1 INK':''),281,y,13,paper,'center',140)
      return
    }
    c.save()
    if(s.front>=85&&!s.bands.pulled.has(band))c.globalAlpha=.75+.25*Math.cos(s.elapsed*2*Math.PI)
    label(c,band,215,y,14)
    ids.forEach((id,j)=>circle(c,244+j*28,y,5.5,s.found.has(id)?red:soot,s.found.has(id)?0:1.5))
    c.restore()
  })
  label(c,'FIND 10 · WET ×3 · PULL +25 · BLOT −5 · WET-LEFT ×2 · INK CASH +15',365,642,15,soot,'left',660)
  label(c,l.W+'W×30 + '+l.D+'D×10 + '+l.P+'P×25 − '+l.X+'X×5 = '+l.subtotal,365,669,24,red,'left',660,true)
  for(const key of ['loupe','rewet']){
    const [x,y,w,h]=buttons[key],busy=key==='loupe'&&s.hint.target
    box(c,busy||!s.ink.drops?'#736e66':key==='loupe'?blue:soot,x,y,w,h)
    label(c,key==='loupe'?'LOUPE':'RE-WET',x+w/2,y+23,19,paper,'center')
    label(c,busy?'IN USE':'1 INK',x+w/2,y+48,14,busy?paper:brass,'center')
  }
  story(c,s)
}
