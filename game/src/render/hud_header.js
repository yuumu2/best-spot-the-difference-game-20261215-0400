import {label,box,clock,number,blue,red,soot,paper,brass} from './layout.js'
export function header(c,s){
  label(c,'SECOND PROOF',16,21,27,blue,'left',218,true)
  const tag=s.shot?'PROOF '+s.shot+' OF 4 · '+clock(s.elapsed):'BLOCK '+(s.index+1)+' OF 9'
  box(c,red,244,7,154,26)
  label(c,tag,321,21,14,paper,'center',146)
  label(c,s.scene.name.toUpperCase(),412,21,14,soot,'left',217,true)
  label(c,'SCENE '+number(s.ledger.score)+' · RUN '+number(s.run),648,21,17,blue,'left',192)
  label(c,'INK',853,21,13)
  for(let i=0;i<5;i++){
    const x=892+i*18
    c.beginPath()
    c.moveTo(x,9)
    c.bezierCurveTo(x-2,14,x-7,18,x-7,23)
    c.bezierCurveTo(x-7,32,x+7,32,x+7,23)
    c.bezierCurveTo(x+7,18,x+2,14,x,9)
    c.closePath()
    if(i<s.ink.drops){
      c.fillStyle=i%2?brass:blue
      c.fill()
    }
    c.strokeStyle=soot
    c.lineWidth=1.5
    c.stroke()
  }
  box(c,blue,983,14,127,12)
  box(c,brass,983,14,127*s.front/100,12)
  box(c,soot,982+127*s.front/100,11,2,18)
  label(c,'DRY '+Math.floor(s.front)+'% · '+clock(s.seconds),1264,21,17,soot,'right',145)
}
