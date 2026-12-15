export const SETS=['First Pulls','The Edition',"Master's Block"].map((name,i)=>{
  const seconds=120-i*10
  return {name,seconds,speed:100/seconds,min:[28,20,14][i],count:[10,12,15][i],
    bands:[[3,2,3,2],[3,3,3,3],[4,4,4,3]][i]}
})
export const EDITION=111
