import {rng} from '../util/rng.js'
import {paper,soot,box} from './layout.js'
export function texture(c){
  const random=rng('rag',1)
  c.save()
  for(let i=0;i<5200;i++){
    c.globalAlpha=.04+random()*.1
    box(c,i%3?soot:paper,random()*616,random()*560,1+random()*3,.7)
  }
  c.globalAlpha=1
  for(let i=0;i<616;i+=2){
    const n=1+random()*2
    box(c,paper,i,0,2,n)
    box(c,paper,i,560-n,2,n)
    box(c,paper,0,i,n,2)
    box(c,paper,616-n,i,n,2)
  }
  c.restore()
}
