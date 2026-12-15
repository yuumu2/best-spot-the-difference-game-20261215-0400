export const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x))
export const lerp=(a,b,t)=>a+(b-a)*t
export const easeOut=t=>1-(1-clamp(t))**3
export const smooth=t=>clamp(t)**2*(3-2*clamp(t))
