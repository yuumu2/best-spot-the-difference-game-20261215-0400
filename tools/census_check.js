import scenes from '../game/src/scenes/registry.js'

// Keep the locked expectations independent of the game's configuration.
const types = ['Omission','Addition','Recolor','Recut','Shift','Count','Flip']
const sets = [
  { count:10, types:[3,2,3,1,1,0,0], bands:[3,2,3,2], min:28 },
  { count:12, types:[2,2,2,2,2,1,1], bands:[3,3,3,3], min:20 },
  { count:15, types:[1,2,2,3,3,2,2], bands:[4,4,4,3], min:14 }
]
const harbor = {
  A1:12, A2:38, A3:61, A4:84, B1:22, B2:47, B3:70, B4:91,
  C1:9, C2:33, C3:56, C4:78, D1:27, D2:52, D3:88
}
let checks=0, failures=0
function check(ok, description) {
  checks++
  if (!ok) failures++
  console.log(ok?'PASS':'FAIL', description)
}
function equal(actual, expected, description) {
  check(actual===expected, description+' = '+actual+' (expected '+expected+')')
}
function checkTypes(diffs, counts, label) {
  types.forEach((type,i)=>equal(diffs.filter(d=>d.type===type).length,counts[i],label+' '+type))
}

function geometry(d, others, min, label) {
  const {cx,cy,w,h}=d
  equal(d.band,cy<140?'A':cy<280?'B':cy<420?'C':'D',label+' band at y='+cy)
  const pct=Math.round(cx/616*100)
  check(Math.abs(d.xPct-pct)<=1,label+' xPct '+d.xPct+' within 1 of '+pct)
  check(w>=min&&h>=min,label+' size '+w+'×'+h+' minimum '+min)
  if (d.type==='Count') {
    check(Number.isFinite(d.drawnW)&&d.drawnW>=min,
      label+' Count drawnW '+d.drawnW+' ≥ '+min)
    check(d.drawnW<=w,label+' counted motif fits declared width '+w)
  }
  const bounds=[cx-w/2,cy-h/2,cx+w/2,cy+h/2]
  check(bounds[0]>=24&&bounds[1]>=24&&bounds[2]<=592&&bounds[3]<=536,
    label+' bounds ['+bounds+'] inside [24,24,592,536]')
  for (const other of others) {
    const dx=Math.abs(cx-other.cx),dy=Math.abs(cy-other.cy)
    const pair=label+' / '+other.id
    const distance=Math.hypot(dx,dy)
    check(distance>=48,pair+' centre distance '+distance.toFixed(2)+' ≥ 48')
    const gap=Math.hypot(Math.max(0,dx-(w+other.w)/2),Math.max(0,dy-(h+other.h)/2))
    check(gap>=48,pair+' edge gap '+gap.toFixed(2)+' ≥ 48')
  }
}

equal(scenes.length,9,'Scene count')
for (const [i,scene] of scenes.entries()) {
  const index=Math.floor(i/3)
  const spec=sets[index]
  const label='Scene '+(i+1)+' '+scene.name
  equal(scene.id,i+1,label+' id')
  equal(scene.setIndex,index,label+' set index')
  if (!spec) continue
  const {diffs}=scene
  equal(diffs.length,spec.count,label+' differences')
  equal(new Set(diffs.map(d=>d.id)).size,diffs.length,label+' unique ids')
  checkTypes(diffs,spec.types,label)
  spec.bands.forEach((count,j)=>{
    const band='ABCD'[j]
    equal(diffs.filter(d=>d.band===band).length,count,label+' band '+band)
  })
  diffs.forEach((d,j)=>geometry(d,diffs.slice(j+1),spec.min,label+' '+d.id))
  if (i===6) {
    for (const [id,pct] of Object.entries(harbor)) {
      const matches=diffs.filter(d=>d.id===id)
      equal(matches.length,1,'Harbor occurrences of '+id)
      equal(matches[0]?.band,id[0],'Harbor '+id+' band')
      equal(matches[0]?.xPct,pct,'Harbor '+id+' exact xPct')
    }
  }
}
sets.forEach((spec,i)=>{
  const group=scenes.slice(3*i,3*i+3).flatMap(s=>s.diffs)
  checkTypes(group,spec.types.map(n=>n*3),'Set '+(i+1))
})
const all=scenes.flatMap(s=>s.diffs)
equal(all.length,111,'Total differences')
checkTypes(all,[18,18,21,18,18,9,9],'Grand total')
console.log(failures?'FAIL':'PASS',checks+' assertions, '+failures+' failures')
if (failures) process.exitCode=1
