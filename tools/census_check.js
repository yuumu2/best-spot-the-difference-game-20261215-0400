import assert from 'node:assert/strict'
import scenes from '../game/src/scenes/registry.js'

const types=['omission','addition','recolor','recut','shift','count','flip']
const rows=[[3,2,3,1,1,0,0],[2,2,2,2,2,1,1],[1,2,2,3,3,2,2]]
const splits=[[3,2,3,2],[3,3,3,3],[4,4,4,3]]
const harbor=[12,38,61,84,22,47,70,91,9,33,56,78,27,52,88]
const totals=types.map(()=>0)
let total=0,bands=0

function check(scene,index){
  const set=Math.floor(index/3),min=[28,20,14][set]
  const {id,objects,diffs}=scene
  const label='Scene '+id
  assert.equal(id,index+1,label)
  assert.equal(scene.setIndex,set,label)
  assert.equal(diffs.length,[10,12,15][set],label+' differences')
  assert.ok(objects.length>=20&&objects.length<=30,label+' object count')
  assert.ok(new Set(objects.map(o=>o.kind)).size>=6,label+' kind diversity')
  assert.equal(new Set(diffs.map(d=>d.id)).size,diffs.length,label+' duplicate ID')
  const counts=types.map(type=>diffs.filter(d=>d.type===type).length)
  assert.deepEqual(counts,rows[set],label+' type census')
  counts.forEach((n,i)=>totals[i]+=n)
  const split=Array.from('ABCD',b=>diffs.filter(d=>d.band===b).length)
  assert.deepEqual(split,splits[set],label+' band census')
  bands+=split.filter(Boolean).length
  total+=diffs.length
  for(const [i,d] of diffs.entries()){
    const {cx,cy,w,h,band,xPct}=d,where=label+' '+d.id
    assert.equal(band,'ABCD'[Math.floor(cy/140)],where+' band')
    assert.ok(Math.abs(xPct-Math.round(cx/616*100))<=1,where+' xPct')
    assert.ok(Math.min(cx-w/2,616-cx-w/2,cy-h/2,560-cy-h/2)>=24,where+' edge')
    assert.ok(Math.min(w,h)>=min,where+' size')
    if(d.type==='count'){
      assert.ok(d.drawnW>=min,where+' drawn width')
      assert.equal(d.apply.drawnW,d.drawnW,where+' count declaration')
    }
    for(const other of diffs.slice(0,i)){
      const dx=Math.abs(cx-other.cx),dy=Math.abs(cy-other.cy)
      assert.ok(Math.hypot(dx,dy)>=48,where+' centre distance to '+other.id)
      const gap=Math.hypot(Math.max(0,dx-(w+other.w)/2),Math.max(0,dy-(h+other.h)/2))
      assert.ok(gap>=48,where+' edge distance to '+other.id)
    }
  }
  if(id===7)harbor.forEach((x,i)=>{
    const b='ABCD'[Math.floor(i/4)],key=b+(i%4+1)
    const d=diffs.find(item=>item.id===key)
    assert.ok(d,label+' missing '+key)
    assert.deepEqual([d.band,d.xPct],[b,x],label+' '+key)
  })
}

try{
  assert.equal(scenes.length,9)
  scenes.forEach(check)
  assert.equal(total,111)
  assert.equal(bands,36)
  assert.deepEqual(totals,[18,18,21,18,18,9,9])
  console.log('PASS — 9 scenes · 111 differences · 36 bands · 3 sets')
}catch(error){
  console.error('FAIL',error.message)
  process.exitCode=1
}
