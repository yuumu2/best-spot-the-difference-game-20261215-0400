export function rng(scene,index){
  let s=2166136261
  for(const c of scene+':'+index) s=Math.imul(s^c.charCodeAt(0),16777619)
  return ()=>{
    s^=s<<13
    s^=s>>>17
    s^=s<<5
    return (s>>>0)/4294967296
  }
}
