import { Session } from '../core/session.js'
const events=[
  [6,'D1'],[11,'B1'],[17,'blot',200,270],[22,'A2'],
  [27,'B2'],[33,'B3'],[38,'B4'],[44,'C1'],[49,'C2'],
  [52,'rewet'],[55,'C3'],[58,'A3'],[60,'loupe'],[64,'D2'],
  [70,'A4'],[74,'D3'],[81,'blot',405,451],[86,'A1'],
  [90,'loupe'],[93,'C4']
]
const frames=[
  [61,280,1820,5,71,2,50],
  [23,85,1625,12,64,3,27],
  [38,200,1740,9,67,4,42],
  [93,498,2038,0,76,2,86]
]
function checkpoint(ok,message) {
  if(!ok&&typeof document!=='undefined') document.title='STAGE ASSERT FAILED'
  console.assert(ok,message)
  if(!ok) throw new Error(message)
}

export function stageTimeline(shot) {
  const [time,...expected]=frames[shot-1]
  const s=new Session()
  s.start(6,1540,61,1)
  for(const [t,action,x,y] of events) {
    if(t>time) break
    s.advance(t)
    if(action==='blot') s.click(x,y)
    else if(action==='rewet') s.rewet()
    else if(action==='loupe') s.hint()
    else {
      const d=s.scene.diffs.find(d=>d.id===action)
      s.click(d.cx,d.cy)
    }
  }
  s.advance(time)
  s.shot=shot
  const actual=[s.ledger.score,s.run,s.left,s.edition,s.ink,s.front]
  const metrics=['score','run','left','edition','ink','front']
  actual.forEach((v,i)=>checkpoint(v===expected[i],
    'Proof '+shot+' '+metrics[i]+' expected '+expected[i]+', got '+v))
  if(shot===1) checkpoint(s.loupe.active?.id==='D2'&&s.ledger.W===8&&s.ledger.D===2,
    'Cover must target D2 with eight wet and two dry seals')
  if(shot===4) checkpoint(s.ledger.subtotal===440&&s.ledger.W===10&&s.ledger.D===5&&
    s.seals.filter(f=>f.hinted).map(f=>f.diff.id).join()==='D2,C4',
    'Results ledger or hinted seals differ from the Harbor timeline')
  return s
}
