export const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x))
export const lerp=(a,b,t)=>a+(b-a)*t
export const easeOut=t=>1-(1-clamp(t))**3
export function stampScale(t){
  return t<.6?lerp(1.25,.95,easeOut(t/.6)):lerp(.95,1,easeOut((t-.6)/.4))
}
