export function objectSeed(sceneId,index) {
  let h=2166136261
  for(const char of sceneId+':'+index) h=Math.imul(h^char.charCodeAt(0),16777619)
  return h>>>0
}
export function rng(sceneId,index) {
  let state=objectSeed(sceneId,index)
  return ()=>{
    state=(state+0x6d2b79f5)>>>0
    let n=Math.imul(state^(state>>>15),state|1)
    n^=n+Math.imul(n^(n>>>7),n|61)
    return ((n^(n>>>14))>>>0)/4294967296
  }
}
