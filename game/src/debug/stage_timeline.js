import {Session} from '../core/session.js'
const events='6D1 11B1 17X 22A2 27B2 33B3 38B4 44C1 49C2 52R 55C3 58A3 60L 64D2 70A4 74D3 81X 86A1 90L 93C4'
const checks=[
  [61,280,1820,5,71,50,2,8,2,1,1,'D2'],
  [23,85,1625,12,64,27,3,3,0,0,1,null],
  [38,200,1740,9,67,42,4,6,0,1,1,null],
  [93,498,2038,0,76,86,2,10,5,4,2,null]
]
export function stageTimeline(shot){
  try{
    const s=new Session(),[end,...expected]=checks[shot-1]
    s.start(6,1540,61,1)
    for(const event of events.split(' ')){
      const [,t,id]=event.match(/^(\d+)(.+)$/)
      if(+t>end)break
      s.advance(+t-s.elapsed)
      if(id==='X')s.click(198,209)
      else if(id==='R'||id==='L')s.use(id==='R'?'rewet':'loupe')
      else{
        const d=s.scene.diffs.find(d=>d.id===id)
        s.click(d.cx,d.cy)
      }
    }
    s.advance(end-s.elapsed)
    const {W,D,P,X,score}=s.ledger
    const actual=[score,s.run,s.left,s.edition,s.front,s.ink.drops,W,D,P,X,s.hint.target?.id??null]
    const assisted=[...s.found.values()].filter(f=>f.loupe).map(f=>f.d.id)
    if(actual.some((v,i)=>v!==expected[i])||s.elapsed!==end||
       s.phase!==(shot===4?'results':'scene')||
       assisted.join()!==(shot===4?'D2,C4':'')||
       (shot===4&&s.allocation.banked!==2))
      throw Error('Proof '+shot+' mismatch '+JSON.stringify(actual))
    s.shot=shot
    if(shot===2)s.found.get('A2').stampTime=end
    return s
  }catch(error){
    document.title='STAGE ASSERT FAILED'
    throw error
  }
}
