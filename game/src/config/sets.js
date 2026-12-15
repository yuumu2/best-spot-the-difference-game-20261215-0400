export const BANDS = ['A','B','C','D']
export const TYPES = ['Omission','Addition','Recolor','Recut','Shift','Count','Flip']
function edition(name, drySeconds, minSize, bands, counts) {
  return { name, drySeconds, speed:100/drySeconds, minSize, bands,
    total:bands.reduce((a,b)=>a+b), types:Object.fromEntries(TYPES.map((t,i)=>[t,counts[i]])) }
}
export const SETS=[
  edition('First Pulls',120,28,[3,2,3,2],[3,2,3,1,1,0,0]),
  edition('The Edition',110,20,[3,3,3,3],[2,2,2,2,2,1,1]),
  edition("Master's Block",100,14,[4,4,4,3],[1,2,2,3,3,2,2])
]
export const EDITION_TOTAL=111
export const BAND_TOTAL=36
