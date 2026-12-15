import scenes from '../scenes/registry.js'
import { ScoreLedger } from './score_ledger.js'
import { InkWell } from './ink_well.js'
import { LoupeHint } from './loupe_hint.js'
import { bandRows } from './bands.js'
import { hitTest } from './hit_test.js'
import { frontPct,isWet,secondsLeft,fixed } from './dry_front.js'
import { SETS } from '../config/sets.js'
import { INK } from '../config/rates.js'

export class Session {
  constructor(sound=()=>{}) {
    this.sound=sound
    this.phase='title'
    this.scene=scenes[0]
  }
  start(index=0,run=0,edition=0,bank=0) {
    this.index=index
    this.scene=scenes[index]
    this.set=SETS[this.scene.setIndex]
    this.phase='scene'
    this.ledger=new ScoreLedger(run,edition)
    this.well=new InkWell(bank)
    this.loupe=new LoupeHint()
    this.found=new Set()
    this.seals=[]
    this.blots=[]
    this.rewetMarks=[]
    this.pulls=[]
    this.elapsed=0
    this.bank=0
    this.remaining=0
    this.shot=null
  }
  get front() {
    return frontPct(this.elapsed,this.set.speed,this.ledger.X,this.rewetMarks.length)
  }
  get seconds() { return secondsLeft(this.front,this.set.speed) }
  get run() { return this.ledger.run }
  get edition() { return this.ledger.edition }
  get left() { return this.scene.diffs.length-this.found.size }
  get rows() { return bandRows(this.scene.diffs,this.found) }
  get ink() { return this.phase==='results'?this.bank:this.well.drops }
  get last() { return this.seals.at(-1) }
  get hasNext() { return Boolean(scenes[this.index+1]) }
  advance(time) {
    if(this.phase!=='scene') return
    this.elapsed=Math.max(this.elapsed,time)
    if(fixed(this.front)) this.finish()
  }
  click(x,y,panel=1) {
    if(this.phase!=='scene') return
    const d=hitTest(this.scene.diffs,x,y,this.found)
    if(d) return this.seal(d,panel)
    if(hitTest(this.scene.diffs,x,y)) return
    this.blots.push({x,y,panel,time:this.elapsed})
    this.ledger.blot()
    this.sound('hiss')
    if(fixed(this.front)) this.finish()
  }
  seal(diff,panel=1) {
    if(this.phase!=='scene'||this.found.has(diff.id)) return
    const hinted=this.loupe.seal(diff.id)
    const wet=!hinted&&isWet(diff,this.front)
    const points=this.ledger.find(wet,hinted)
    this.found.add(diff.id)
    this.seals.push({diff,panel,hinted,wet,points,n:this.found.size,time:this.elapsed})
    this.sound(wet?'thup':'tick')
    if(this.rows.find(row=>row.band===diff.band).pulled) {
      this.ledger.pull()
      const addedInk=this.well.pull()
      this.pulls.push({band:diff.band,time:this.elapsed,addedInk})
      this.sound('chime')
    }
    if(!this.left) this.finish()
  }
  hint() {
    if(this.phase==='scene') return this.loupe.use(this.scene,this.found,this.front,this.well)
  }
  rewet() {
    if(this.phase!=='scene'||!this.well.spend(INK.rewet)) return
    this.rewetMarks.push({time:this.elapsed,from:this.front})
    this.sound('roll')
  }
  finish() {
    this.phase='results'
    this.loupe.active=null
    this.remaining=this.well.drops
    this.allocate(this.hasNext?INK.bank:0)
  }
  allocate(bank) {
    if(this.phase!=='results') return
    // Reprice the same uncommitted drops when the player changes the split.
    this.well.drops=this.remaining
    const split=this.well.settle(this.hasNext?bank:0)
    this.bank=split.bank
    this.ledger.finish(this.front,this.left===0,split.cash)
  }
  next() {
    if(this.phase!=='results') return
    if(!this.hasNext) this.phase='title'
    else this.start(this.index+1,this.run,this.edition,this.bank)
  }
}
