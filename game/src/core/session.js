import {SETS} from '../config/sets.js'
import scenes from '../scenes/registry.js'
import {dryFront,isWet,remaining} from './dry_front.js'
import {Bands} from './bands.js'
import {LoupeHint} from './loupe_hint.js'
import {InkWell} from './ink_well.js'
import {ScoreLedger} from './score_ledger.js'
import {hitTest} from './hit_test.js'

export class Session {
  constructor(sound=()=>{}){
    this.sound=sound
    this.start()
    this.phase='title'
  }
  start(index=0,run=0,edition=0,bank=0){
    this.index=index
    this.scene=scenes[index]
    this.speed=SETS[this.scene.setIndex].speed
    this.runBase=run
    this.editionBase=edition
    this.ink=new InkWell(bank)
    this.ledger=new ScoreLedger()
    this.bands=new Bands(this.scene.diffs)
    this.hint=new LoupeHint()
    this.found=new Map()
    this.blots=[]
    this.pull=null
    this.elapsed=this.rewetMarks=0
    this.lastRewet=-Infinity
    this.phase='scene'
  }
  get final(){return this.index===scenes.length-1}
  get front(){return dryFront(this.elapsed,this.speed,this.ledger.X,this.rewetMarks)}
  get seconds(){return remaining(this.front,this.speed)}
  get left(){return this.scene.diffs.length-this.found.size}
  get run(){return this.runBase+this.ledger.score}
  get edition(){return this.editionBase+this.found.size}
  advance(dt){
    if(this.phase!=='scene')return
    this.elapsed+=Math.min(dt,Math.max(0,(100-this.front)/this.speed))
    if(this.front>=100-1e-9)this.finish()
  }
  use(action){
    if(this.phase!=='scene'||!this.ink.drops)return
    if(action==='loupe'){
      if(!this.hint.activate(this.scene,this.found,this.front))return
      this.sound('tick')
    }else if(action==='rewet'){
      this.rewetMarks++
      this.lastRewet=this.elapsed
      this.sound('roll')
    }else return
    this.ink.spend()
  }
  click(x,y,panel=1){
    if(this.phase!=='scene')return
    const d=hitTest(this.scene.diffs,x,y,this.found)
    const time=this.elapsed
    if(!d){
      this.blots.push({x,y,time,panel})
      this.ledger.blot()
      this.sound('hiss')
      if(this.front>=100)this.finish()
      return
    }
    const loupe=this.hint.seal(d.id),wet=!loupe&&isWet(d,this.front)
    const points=this.ledger.find(wet,loupe)
    this.found.set(d.id,{d,time,wet,loupe,points,panel,n:this.found.size+1})
    this.sound(wet?'thup':'tick')
    if(this.bands.check(d.band,this.found)){
      this.ledger.pull()
      this.pull={band:d.band,time,added:this.ink.pull()}
      this.sound('chime')
    }
    if(!this.left)this.finish()
  }
  finish(){
    this.phase='results'
    this.hint.target=null
    this.leftover=this.ink.drops
    this.allocate(this.final?0:2)
  }
  allocate(keep){
    if(this.phase!=='results')return
    this.ink.drops=this.leftover
    this.allocation=this.ink.settle(this.final?0:keep)
    this.ledger.finish(this.front,!this.left,this.allocation.cashed)
  }
  next(){
    if(this.phase!=='results')return
    if(this.final)this.start()
    else this.start(this.index+1,this.run,this.edition,this.allocation.banked)
  }
}
